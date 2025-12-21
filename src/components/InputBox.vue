<template>
    <div class="inputBoxContainer">
        <v-text-field v-model.trim="message" placeholder="Ask a question..." @keyup.enter="sendMessage" variant="solo"
            class="inputBox" append-inner-icon="mdi-send" @click:append-inner="sendMessage" :disabled="isLoading"
            :loading="isLoading">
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
const isLoading = ref(false)

const sendMessage = async () => {
    if (isLoading.value) return

    // Ensure we have an active chat
    if (!chatsStore.activeChat) {
        chatsStore.createNewChat(message.value)
    }

    const userMessage: Message = {
        role: 'user',
        content: message.value.trim(),
    }

    // Add user message to chat
    chatsStore.addMessage(userMessage)

    const currentMessage = message.value.trim()
    message.value = ''
    isLoading.value = true

    try {
        // Get all messages for context
        const messages = chatsStore.activeChat!.messages.map(msg => ({
            role: msg.role,
            content: msg.content,
        }))

        // Call Cerebras API
        const response = await createChatCompletion(messages)

        if (response) {
            // Add assistant response to chat
            chatsStore.addMessage({
                role: 'assistant',
                content: response.content || '',
            })
        }
    } catch (error) {
        console.error('Failed to send message:', error)
        // Add error message
        chatsStore.addMessage({
            role: 'assistant',
            content: 'Sorry, I encountered an error. Please try again.',
        })
    } finally {
        isLoading.value = false
    }
}
</script>
<style scoped lang="scss"></style>