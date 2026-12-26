// Private facade. There is no database binding, public route or generic query.
import { WorkerEntrypoint } from 'cloudflare:workers'

export class LearningHub extends WorkerEntrypoint {
  status() { return this.env.RESERVATIONS.status() }
  issue() { return this.env.RESERVATIONS.issue() }
}

export default { fetch() { return new Response(null, { status: 404 }) } }
