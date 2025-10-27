<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { type Event } from '@/types'
import EventService from '@/services/EventService'

const event = ref<Event | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

const props = defineProps({
  id: {
    type: String,
    required: true
  }
})

onMounted(() => {
  loading.value = true
  EventService.getEvent(parseInt(props.id))
    .then((response) => {
      event.value = response.data
    })
    .catch((err) => {
      error.value = 'Failed to load event details'
      console.error('Error loading event:', err)
    })
    .finally(() => {
      loading.value = false
    })
})
</script>

<template>
  <div class="event-detail-container">
    <div v-if="loading">
      <p>Loading event details...</p>
    </div>
    <div v-else-if="error">
      <p class="error-message">{{ error }}</p>
    </div>
    <div v-else-if="event">
      <h1>{{ event.title }}</h1>
      <p>{{ event.time }} on {{ event.date }} @ {{ event.location }}</p>
      <p>{{ event.description }}</p>
    </div>
    <div v-else>
      <p>Event not found</p>
    </div>
  </div>
</template>

<style scoped>
.event-detail-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

h1 {
  color: #2c3e50;
  margin-bottom: 20px;
  font-size: 28px;
}

p {
  line-height: 1.6;
  margin-bottom: 15px;
  color: #34495e;
  font-size: 16px;
}

.error-message {
  color: #e74c3c;
  background-color: #fadbd8;
  padding: 10px;
  border-radius: 4px;
  border-left: 4px solid #e74c3c;
}
</style>