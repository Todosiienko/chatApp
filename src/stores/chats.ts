import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export interface Message {
  role: 'user' | 'assistant' | 'system'
  content: string
  id?: string
  timestamp?: Date
}

export interface Chat {
  id: string
  title: string
  messages: Message[]
}

export const useChatsStore = defineStore('chats', () => {
  const chats = ref<Chat[]>([])
  const activeChat = ref<Chat | null>(null)
  
  const addMessage = (message: Message) => {
    if (activeChat.value) {
      activeChat.value.messages.push({
        ...message,
        id: Date.now().toString(),
        timestamp: new Date(),
      })
    }
  }
  
  const createNewChat = () => {
    const newChat: Chat = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
    }
    chats.value.push(newChat)
    activeChat.value = newChat
    return newChat
  }
  
  return { chats, activeChat, addMessage, createNewChat }
})
