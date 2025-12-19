<template>
    <div class="inputBoxContainer">
        <v-text-field v-model="message" placeholder="Ask a question..." @keyup.enter="sendMessage" variant="solo"
            class="inputBox" append-inner-icon="mdi-send" @click:append-inner="sendMessage">
        </v-text-field>
    </div>
</template>
<script setup lang="ts">
import { useChatsStore } from '../stores/chats'
const chatsStore = useChatsStore()
import { ref } from 'vue'
const message = ref('')
const sendMessage = () => {
    console.log(message.value)
    message.value = ''
}
</script>
<style scoped lang="scss"></style>