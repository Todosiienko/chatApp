<template>
    <div class="inputBoxContainer">
        <v-text-field v-model.trim="message" placeholder="Ask a question..." @keyup.enter="sendMessage" variant="solo"
            class="inputBox" append-inner-icon="mdi-send" @click:append-inner="sendMessage" :disabled="chatsStore.isLoading"
            :loading="chatsStore.isLoading">
        </v-text-field>
    </div>
</template>
<script setup lang="ts">
import { useChatsStore } from '../stores/chats'
import { ref } from 'vue'
import { createChatCompletion } from '../services/cerebras'
import type { Message } from '../stores/chats'

const chatsStore = useChatsStore()
const message = ref('')

const sendMessage = async () => {
    if (chatsStore.isLoading) return

    if (!message.value) return

    if (!chatsStore.activeChat) {
        chatsStore.createNewChat(message.value)
    }

    const userMessage: Message = {
        role: 'user',
        content: message.value,
    }

    chatsStore.addMessage(userMessage)

    message.value = ''
    chatsStore.isLoading = true

    try {
        const messages = chatsStore.activeChat!.messages.map(msg => ({
            role: msg.role,
            content: msg.content,
        }))

        const response = await createChatCompletion(messages)

        if (response) {
            chatsStore.addMessage({
                role: 'assistant',
                content: response.content || '',
            })
        }
    } catch (error) {
        console.error('Failed to send message:', error)
        chatsStore.addMessage({
            role: 'assistant',
            content: 'Sorry, I encountered an error. Please try again.',
        })
    } finally {
        chatsStore.isLoading = false
    }
}
</script>
<style scoped lang="scss"></style>