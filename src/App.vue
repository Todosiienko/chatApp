<template>
  <v-responsive class="border rounded">
    <v-app>
      <v-app-bar title="AI Chatting App">
        <v-btn @click="createNewChat" class="newChatButton">
          <v-icon>mdi-message-outline</v-icon>
          New Chat
        </v-btn>
      </v-app-bar>

      <SideBar />

      <v-main class="main">
        <v-container class="container">
          <chat-view class="chatView" />
        </v-container>
      </v-main>
    </v-app>
  </v-responsive>
</template>
<script setup lang="ts">
import ChatView from './views/ChatView.vue'
import SideBar from './components/SideBar.vue'
import { useChatsStore } from './stores/chats'
import { onBeforeMount, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const chatsStore = useChatsStore()
const router = useRouter()
const route = useRoute()

function createNewChat(): void {
  chatsStore.activeChat = null
  router.push('/')
}

onBeforeMount(() => {
  if (localStorage.getItem('chats')) {
    chatsStore.chats = JSON.parse(localStorage.getItem('chats') || '[]')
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

window.addEventListener('beforeunload', () => {
  if (chatsStore.chats.length > 0) {
    localStorage.setItem('chats', JSON.stringify(chatsStore.chats))
  }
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
