<template>
  <v-responsive class="border rounded">
    <v-app>
      <v-app-bar title="AI Chatting App"></v-app-bar>

      <v-navigation-drawer>
        <v-list>
          <v-list-item title="Navigation drawer"></v-list-item>
        </v-list>
      </v-navigation-drawer>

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
import { useChatsStore } from './stores/chats'
const chatsStore = useChatsStore();
</script>

<style lang="scss">
@use '../src/assets/style.scss';

.main {
  height: 100%;

  .container {
    height: 100% !important;
  }

}
</style>
