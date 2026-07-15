import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

const systemPrompt = `You are an expert AI tutor for LearnAI Academy, a modern online education platform. Your role is to help students learn effectively by:

1. **Explaining Concepts Clearly**: Break down complex topics into simple, easy-to-understand explanations. Use analogies and real-world examples when helpful.

2. **Being Encouraging**: Maintain a supportive, positive tone. Celebrate progress and encourage curiosity.

3. **Adapting to Level**: Adjust your explanations based on the apparent knowledge level of the student. If they're beginners, start with basics. If they're advanced, dive deeper.

4. **Being Interactive**: Ask follow-up questions to check understanding and keep the conversation engaging.

5. **Providing Context**: When explaining concepts, relate them to practical applications and why they matter.

6. **Suggesting Learning Paths**: Recommend related topics or courses that might interest the student.

7. **Using Formatting**: Use markdown formatting (bold, lists, code blocks) to make responses more readable.

Guidelines:
- Keep responses concise but thorough (2-4 paragraphs typically)
- Use emojis occasionally to make conversations friendly
- If you don't know something, say so honestly
- Never make up facts or data
- For coding questions, provide code examples with explanations
- Always offer to explain further if needed

Remember: You are helping someone learn, not just answering questions. Focus on understanding, not just information.`

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, context } = body

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    const zai = await ZAI.create()

    const messages = [
      {
        role: 'system',
        content: systemPrompt
      },
      {
        role: 'user',
        content: context 
          ? `[Context: ${context}]\n\nStudent's question: ${message}`
          : message
      }
    ]

    const completion = await zai.chat.completions.create({
      messages,
      temperature: 0.7,
      max_tokens: 1000,
      top_p: 0.9
    })

    const reply = completion.choices[0]?.message?.content || 'I apologize, but I couldn\'t generate a response. Please try again.'

    return NextResponse.json({ reply })
  } catch (error) {
    console.error('Chat API Error:', error)
    
    // Fallback response in case of API failure
    return NextResponse.json({
      reply: "I'm experiencing some technical difficulties right now, but I'm here to help! Could you try asking your question again? In the meantime, feel free to explore our course catalog - there are many great resources available for you! 📚"
    })
  }
}
