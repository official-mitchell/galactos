/* 2026-11-03: form Worker. Emails submissions to a verified inbox.
   2026-12-07: allow https://www.galactos.io. Send from hello@galactos.io.
   2026-12-08: MAX-1279 rejects a filled company_website trap and limits posts per IP. */
import { EmailMessage } from "cloudflare:email";
import { createMimeMessage } from "mimetext";

const recentPosts = new Map();

function rateLimited(ip) {
	const now = Date.now();
	const hits = (recentPosts.get(ip) || []).filter((at) => now - at < 10 * 60 * 1000);
	if (hits.length >= 5) {
		recentPosts.set(ip, hits);
		return true;
	}
	hits.push(now);
	recentPosts.set(ip, hits);
	return false;
}

const ALLOWED_ORIGINS = [
	"https://galactos.io",
	"https://www.galactos.io",
	"http://localhost:5173",
	"http://localhost:8443",
];

export default {
	async fetch(request, env) {
		const origin = request.headers.get("Origin") || "";
		const cors = {
			"Access-Control-Allow-Origin": ALLOWED_ORIGINS.includes(origin)
				? origin
				: ALLOWED_ORIGINS[0],
			"Access-Control-Allow-Methods": "POST, OPTIONS",
			"Access-Control-Allow-Headers": "Content-Type",
		};
		const reply = (obj, status = 200) =>
			new Response(JSON.stringify(obj), {
				status,
				headers: { ...cors, "Content-Type": "application/json" },
			});

		if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
		if (request.method !== "POST") return reply({ ok: false, error: "Method not allowed" }, 405);

		let data;
		try {
			const type = request.headers.get("Content-Type") || "";
			data = type.includes("application/json")
				? await request.json()
				: Object.fromEntries(await request.formData());
		} catch {
			return reply({ ok: false, error: "Bad request" }, 400);
		}

		if (String(data.company_website || "").trim()) {
			return reply({ ok: false, error: "Rejected" }, 400);
		}
		const ip = request.headers.get("CF-Connecting-IP") || "unknown";
		if (rateLimited(ip)) return reply({ ok: false, error: "Too many requests" }, 429);

		const text = Object.entries(data)
			.filter(([key]) => key !== "company_website")
			.map(([k, v]) => `${k}: ${String(v).slice(0, 2000)}`)
			.join("\n");
		if (!text) return reply({ ok: false, error: "Empty form" }, 400);

		const msg = createMimeMessage();
		msg.setSender({ name: "Galactos site", addr: "hello@galactos.io" });
		msg.setRecipient(env.DESTINATION);
		msg.setSubject("New galactos.io form submission");
		msg.addMessage({ contentType: "text/plain", data: text });

		try {
			await env.SEND_EMAIL.send(
				new EmailMessage("hello@galactos.io", env.DESTINATION, msg.asRaw())
			);
		} catch {
			return reply({ ok: false, error: "Could not send" }, 500);
		}
		return reply({ ok: true });
	},
};
