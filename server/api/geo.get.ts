// Returns the visitor's country code. Vercel adds this header at the edge.
export default defineEventHandler((event) => {
  const country = getRequestHeader(event, 'x-vercel-ip-country') || null
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  return { country }
})
