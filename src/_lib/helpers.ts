export const getStatusBgTw = (statusCode: number| null) => {
  if (!statusCode) return ""
  if (statusCode < 300) return "bg-green-500/10"
  if (statusCode < 400) return "bg-blue-500/10"
  return "bg-red-500/10"
}
export const getStatusTextTw = (statusCode: number | null) => {
  if (!statusCode) return ""
  if (statusCode < 300) return "text-green-400"
  if (statusCode < 400) return "text-blue-400"
  return "text-red-400"
}