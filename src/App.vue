<template>
  <v-responsive class="border rounded">
    <v-app :theme="theme">
      <v-app-bar title="AI Chatting App">
        <template v-slot:prepend>
          <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
        </template>
        <v-btn :prepend-icon="theme === 'light' ? 'mdi-weather-sunny' : 'mdi-weather-night'" text="Toggle Theme" slim
          @click="setTheme"></v-btn>
        <v-btn @click="createNewChat" class="newChatButton">
          <v-icon>mdi-message-outline</v-icon>
          New Chat
        </v-btn>
      </v-app-bar>

      <SideBar :drawer="drawer" @update:modelValue="(v) => drawer = v" />

      <v-main class="main">
        <v-container class="container">
          <router-view class="chatView" />
        </v-container>
      </v-main>
    </v-app>
  </v-responsive>
</template>
<script setup lang="ts">
import SideBar from './components/SideBar.vue'
import { useChatsStore, type Chat } from './stores/chats'
import { onBeforeMount, watch, onUnmounted, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const chatsStore = useChatsStore()
const router = useRouter()
const route = useRoute()

const drawer = ref(true)

const theme = ref('light')

function setTheme(): void {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}


function createNewChat(): void {
  chatsStore.activeChat = null
  router.push('/')
}

onBeforeMount(() => {
  try {
    const storedChats = localStorage.getItem('chats')
    if (storedChats) {
      const parsedChats = JSON.parse(storedChats) as Chat[]
      chatsStore.chats = parsedChats.map(chat => ({
        ...chat,
        messages: chat.messages.map(msg => ({
          ...msg,
          timestamp: msg.timestamp ? new Date(msg.timestamp) : new Date(),
        })),
      }))
    }
  } catch (error) {
    console.error('Failed to load chats from localStorage:', error)
    localStorage.removeItem('chats')
  }

  updateActiveChatFromRoute()
})

watch(
  () => route.params.id,
  () => {
    updateActiveChatFromRoute()
  }
)

function updateActiveChatFromRoute(): void {
  if (route.params.id) {
    chatsStore.activeChat = chatsStore.chats.find(
      chat => chat.id === route.params.id
    ) || null
  } else {
    chatsStore.activeChat = null
  }
}

const saveChatsToStorage = () => {
  try {
    if (chatsStore.chats.length > 0) {
      localStorage.setItem('chats', JSON.stringify(chatsStore.chats))
    }
  } catch (error) {
    console.error('Failed to save chats to localStorage:', error)
  }
}

window.addEventListener('beforeunload', saveChatsToStorage)

watch(
  () => chatsStore.chats,
  () => {
    saveChatsToStorage()
  },
  { deep: true }
)

onUnmounted(() => {
  window.removeEventListener('beforeunload', saveChatsToStorage)
})
</script>

<style lang="scss">
@use '../src/assets/style.scss';


.newChatButton {
  cursor: pointer;
}

.main {
  height: 100%;

  .container {
    height: 100% !important;
  }

}
</style>
