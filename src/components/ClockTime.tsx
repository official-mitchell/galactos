export function ClockTime({ value }: { value: string }) {
  return (
    <time className="clock-time" dateTime={value}>
      {value}
    </time>
  )
}

export function ClockText({ children }: { children: string }) {
  return children
    .split(/(\b\d{2}:\d{2}\b)/)
    .map((part, index) =>
      index % 2 ? <ClockTime key={index} value={part} /> : part,
    )
}
