<template>
    <v-navigation-drawer :model-value="drawer" @update:model-value="updateModelValueHandler">
        <v-list class="chatList">
            <v-list-subheader>Your Chats</v-list-subheader>
            <v-list-item v-for="chat in chatList" :key="chat.id" @click="chatClickHandler(chat)"
                :class="{ activeChat: chat.id === chatsStore.activeChat?.id }">
                {{ chat.title }}
            </v-list-item>
        </v-list>
    </v-navigation-drawer>
</template>
<script setup lang="ts">
import { useChatsStore, type Chat } from '../stores/chats'
import { useRouter } from 'vue-router'
import { computed } from 'vue'
const chatsStore = useChatsStore()
const router = useRouter()

const props = defineProps<{
    drawer: boolean
}>()
const emits = defineEmits<{
    (e: 'update:modelValue', value: boolean): void
}>()

const chatList = computed(() => {
    return [...chatsStore.chats].reverse()
})

function updateModelValueHandler(value: boolean): void {
    emits('update:modelValue', value)
}

function chatClickHandler(chat: Chat): void {
    chatsStore.activeChat = chat
    router.push(`/chat/${chat.id}`)
}
</script>
<style scoped lang="scss">
.chatList {
    padding: 14px;

    :deep(.v-list-item) {
        border-radius: 10px;
    }

    .activeChat {
        border-radius: 10px;
        border: 1px solid silver;

        .v-list-item {
            &:hover {
                background-color: silver;
            }
        }

    }
}
</style>