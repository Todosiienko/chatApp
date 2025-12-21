import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useRouter } from 'vue-router'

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
  const router = useRouter()
  const chats = ref<Chat[]>([])
  const activeChat = ref<Chat | null>(null)
  const isLoading = ref(false)

  const addMessage = (message: Message) => {
    if (activeChat.value) {
      activeChat.value.messages.push({
        ...message,
        id: Date.now().toString(),
        timestamp: new Date(),
      })
    }
  }

  const createNewChat = (title: string = 'New Chat') => {
    if (title.length > 20) {
      title = title[0]?.toUpperCase() + title.substring(1, 20) + '...'
    } else {
      title = title[0]?.toUpperCase() + title.substring(1)
    }

    const newChat: Chat = {
      id: Date.now().toString(),
      title,
      messages: [],
    }
    chats.value.push(newChat)
    activeChat.value = newChat
    router.push(`/chat/${newChat.id}`)
    return newChat
  }

  return { chats, activeChat, isLoading, addMessage, createNewChat }
})
