// Private service binding only. This is separate from the Pages gate.
import { WorkerEntrypoint } from 'cloudflare:workers'
import { learningStatus, learningPass } from './learning.mjs'

export class LearningHub extends WorkerEntrypoint {
  status() { return learningStatus(this.env.ACCESS) }
  issue() { return learningPass(this.env.ACCESS) }
}

export default { fetch() { return new Response(null, { status: 404 }) } }
