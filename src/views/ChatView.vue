<template>
    <div class="chatViewContainer">
        <div class="chatViewContent">
            <div v-if="!chatsStore.activeChat" class="emptyChatMessage">
                <p>Where should we begin?</p>
            </div>
            <MessageList v-else class="messageList" />
        </div>
        <InputBox class="inputBox" />
    </div>
</template>
<script setup lang="ts">
import { useChatsStore } from '../stores/chats'
import MessageList from '../components/MessageList.vue'
const chatsStore = useChatsStore()
import InputBox from '../components/InputBox.vue'
</script>
<style scoped lang="scss">
.chatViewContainer {
    height: 100%;
    display: flex;
    flex-direction: column;

    .chatViewContent {
        flex: 1;
        overflow-y: auto;
        max-height: 80vh;

        .emptyChatMessage {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100%;
            padding: 20px;
            text-align: center;
        }
    }
}
</style>