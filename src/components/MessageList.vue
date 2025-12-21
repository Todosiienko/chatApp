<template>
    <div class="messageListContainer">
        <div v-if="!chatsStore.activeChat?.messages.length" class="emptyState">
            <p>No messages yet. Start a conversation!</p>
        </div>
        <div v-else class="messages">
            <ChatMessage v-for="msg in chatsStore.activeChat.messages" :key="msg.id" :message="msg" />
            <div v-if="chatsStore.isLoading" class="loadingIndicator">
                <v-progress-circular indeterminate color="primary" size="32"></v-progress-circular>
                <span class="loadingText">AI is thinking...</span>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { useChatsStore } from '../stores/chats'
import ChatMessage from './ChatMessage.vue'

const chatsStore = useChatsStore()
</script>
<style scoped lang="scss">
.messageListContainer {
    height: 100%;
    display: flex;
    flex-direction: column;

    .emptyState {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
        color: rgba(0, 0, 0, 0.5);
    }

    .messages {
        flex: 1;
        overflow-y: auto;
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .loadingIndicator {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 16px;
        margin-top: 8px;

        .loadingText {
            color: rgba(0, 0, 0, 0.6);
            font-size: 0.9rem;
        }
    }
}
</style>