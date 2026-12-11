/* 2026-12-11: also wires the replay buttons.
   2026-12-09: Spine and seams load after the first paint so their animation code is not part of the first script. */
import '../../motion/register'
import { ReplayButtons } from './ReplayButtons'
import { Seams } from './Seams'
import { Spine } from './Spine'

export function PageTrace() {
  return (
    <>
      <Spine />
      <Seams />
      <ReplayButtons />
    </>
  )
}
