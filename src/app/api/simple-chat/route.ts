export async function POST(req: Request) {
  const { messages } = await req.json()

  console.log('[Simple Chat] Received', messages.length, 'messages')

  // Create a simple text stream response
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode('Hello! I received your message: '))
      controller.enqueue(new TextEncoder().encode(messages[messages.length - 1]?.content || 'no content'))
      controller.enqueue(new TextEncoder().encode('\n\nBased on your query, here are some insights about Indian suppliers:\n\n'))
      controller.enqueue(
        new TextEncoder().encode(
          '✓ Kanpur Leather Co. - Kanpur, Uttar Pradesh - Rating: 4.8/5 - Lead time: 21 days - MOQ: 500 units\n'
        )
      )
      controller.enqueue(
        new TextEncoder().encode(
          '✓ Premium Hides Ltd. - Chennai, Tamil Nadu - Rating: 4.6/5 - Lead time: 18 days - MOQ: 300 units\n'
        )
      )
      controller.enqueue(
        new TextEncoder().encode(
          '✓ Tiruppur Textiles Inc. - Tiruppur, Tamil Nadu - Rating: 4.7/5 - Lead time: 14 days - MOQ: 1000 units\n'
        )
      )
      controller.close()
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Transfer-Encoding': 'chunked',
    },
  })
}
