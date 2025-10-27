<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useMessageStore } from '@/stores/message'
import { useEventStore } from '@/stores/event'
import { storeToRefs } from 'pinia'

const router = useRouter()
const messageStore = useMessageStore()
const eventStore = useEventStore()
const { event } = storeToRefs(eventStore)

const saveChanges = () => {
  messageStore.updateMessage('Data has been updated')
  setTimeout(() => {
    messageStore.resetMessage()
  }, 3000)
  router.push({ 
    name: 'event-detail-view',
    params: { id: event.value?.id.toString() } 
  })
}
</script>
<template>
  <div class="edit-container">
    <h2>Edit Event</h2>
    <p>Edit event here</p>
    <button @click="saveChanges" class="save-btn">Save Changes</button>
  </div>
</template>

<style scoped>
.edit-container {
  max-width: 600px;
  margin: 20px auto;
  padding: 20px;
}

h2 {
  color: #333;
  margin-bottom: 20px;
}

.save-btn {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  margin-top: 20px;
}

.save-btn:hover {
  background-color: #3aa876;
}
</style>