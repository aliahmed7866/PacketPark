// Only the private reservation service needs D1 access for the guest integration.
import { WorkerEntrypoint } from 'cloudflare:workers'
import { learningStatus, learningPass } from './learning.mjs'

export class GuestReservation extends WorkerEntrypoint {
  status() { return learningStatus(this.env.ACCESS) }
  issue() { return learningPass(this.env.ACCESS) }
}

export default { fetch() { return new Response(null, { status: 404 }) } }
