<template>
    <div class="chatMessageContainer" :class="{ 'user': message.role === 'user', 'assistant': message.role === 'assistant' }">
        <div class="chatMessageContent">
            <div class="messageRole">{{ message.role === 'user' ? 'You' : 'Assistant' }}</div>
            <div class="messageText">{{ message.content }}</div>
        </div>
    </div>
</template>
<script setup lang="ts">
import type { Message } from '../stores/chats'

defineProps<{
    message: Message
}>()
</script>
<style scoped lang="scss">
.chatMessageContainer {
    display: flex;
    margin-bottom: 8px;
    
    &.user {
        justify-content: flex-end;
        
        .chatMessageContent {
            background-color: #1976d2;
            color: white;
            border-radius: 18px 18px 4px 18px;
        }
    }
    
    &.assistant {
        justify-content: flex-start;
        
        .chatMessageContent {
            background-color: #f5f5f5;
            color: #333;
            border-radius: 18px 18px 18px 4px;
        }
    }
    
    .chatMessageContent {
        max-width: 70%;
        padding: 12px 16px;
        
        .messageRole {
            font-size: 0.75rem;
            font-weight: 600;
            margin-bottom: 4px;
            opacity: 0.8;
        }
        
        .messageText {
            font-size: 0.9rem;
            line-height: 1.5;
            white-space: pre-wrap;
            word-wrap: break-word;
        }
    }
}
</style>