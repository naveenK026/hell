export async function GET() {
  const apiKey = process.env.OPENAI_API_KEY
  
  return Response.json({
    status: 'ok',
    hasApiKey: !!apiKey,
    message: 'Chat API is working',
  })
}
