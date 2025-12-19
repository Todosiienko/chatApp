import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useChatsStore = defineStore('chats', () => {
  const chats = ref([])
  const activeChat = ref(null)
  return { chats, activeChat }
})
