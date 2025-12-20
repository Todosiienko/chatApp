import Cerebras from '@cerebras/cerebras_cloud_sdk'
console.log('CEREBRAS_API_KEY', import.meta.env.VITE_CEREBRAS_API_KEY)
const client = new Cerebras({
  apiKey: import.meta.env.VITE_CEREBRAS_API_KEY,
})

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export async function createChatCompletion(messages: ChatMessage[]) {
  try {
    const chatCompletion = await client.chat.completions.create({
      model: 'llama3.1-8b',
      messages: messages,
    })

    return chatCompletion?.choices[0]?.message
  } catch (error) {
    console.error('Error creating chat completion:', error)
    throw error
  }
}

export default client
