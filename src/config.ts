/** API base URL (no trailing slash). Override with Vite env in production. */
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? 'http://localhost:8080'

/** Default fare per seat (₹) when backend does not expose pricing on trip DTOs. */
export const DEFAULT_FARE_PER_SEAT = Number(import.meta.env.VITE_FARE_PER_SEAT ?? 499)
