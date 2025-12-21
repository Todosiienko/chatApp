import Cerebras from '@cerebras/cerebras_cloud_sdk'

const apiKey = import.meta.env.VITE_CEREBRAS_API_KEY

if (!apiKey) {
  console.warn(
    'VITE_CEREBRAS_API_KEY is not set. Please set it in your .env file.'
  )
}

const client = new Cerebras({
  apiKey: apiKey || '',
})

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export async function createChatCompletion(messages: ChatMessage[]) {
  if (!apiKey) {
    throw new Error('API key is not configured. Please set VITE_CEREBRAS_API_KEY in your .env file.')
  }

  if (!messages || messages.length === 0) {
    throw new Error('Messages array cannot be empty')
  }

  try {
    const chatCompletion = await client.chat.completions.create({
      model: 'llama3.1-8b',
      messages: messages,
    })

    if (!chatCompletion?.choices?.[0]?.message) {
      throw new Error('Invalid response from API')
    }

    return chatCompletion.choices[0].message
  } catch (error) {
    console.error('Error creating chat completion:', error)
    if (error instanceof Error) {
      throw error
    }
    throw new Error('Failed to create chat completion')
  }
}

export default client
