<script setup lang="ts">
import { useMessageStore } from '@/stores/message'
import { useEventStore } from '@/stores/event'
import { storeToRefs } from 'pinia'

const eventStore = useEventStore()
const { event } = storeToRefs(eventStore)

const store = useMessageStore()
const { message } = storeToRefs(store)
</script>
<template>
  <div v-if="event">
    <div v-if="message" class="local-flash-message">
      <h4>{{ message }}</h4>
    </div>
    <p>{{ event.time }} on {{ event.date }} @ {{ event.location }}</p>
    <p>{{ event.description }}</p>
  </div>
</template>

<style scoped>
.event-detail-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

nav {
  margin: 20px 0;
  padding: 10px 0;
  border-bottom: 1px solid #ddd;
}

nav a {
  margin: 0 10px;
  color: #3498db;
  text-decoration: none;
}

nav a:hover {
  text-decoration: underline;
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

.local-flash-message {
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 4px;
  padding: 10px;
  margin-bottom: 20px;
  text-align: center;
  animation: yellofade 3s ease-in-out;
}

@keyframes yellofade {
  from {
    background-color: yellow;
  }
  to {
    background-color: #f8f9fa;
  }
}

.error-message {
  color: #e74c3c;
  background-color: #fadbd8;
  padding: 10px;
  border-radius: 4px;
  border-left: 4px solid #e74c3c;
}
</style>