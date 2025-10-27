<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useMessageStore } from '@/stores/message'
import { useEventStore } from '@/stores/event'
import { storeToRefs } from 'pinia'

const router = useRouter()
const messageStore = useMessageStore()
const eventStore = useEventStore()
const { event } = storeToRefs(eventStore)

const register = () => {
  messageStore.updateMessage('Registration successful!')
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
  <div class="register-container">
    <h2>Register for Event</h2>
    
    <div class="event-info">
      <h3>Event Registration</h3>
      <p>Complete the form below to register for this event.</p>
    </div>
    
    <div class="register-form">
      <h4>Your Information</h4>
      <div class="form-group">
        <label for="name">Full Name:</label>
        <input type="text" id="name" placeholder="Enter your name" required>
      </div>
      <div class="form-group">
        <label for="email">Email:</label>
        <input type="email" id="email" placeholder="Enter your email" required>
      </div>
      <div class="form-group">
        <label for="phone">Phone (Optional):</label>
        <input type="tel" id="phone" placeholder="Enter your phone number">
      </div>
      <button @click="register" class="register-btn">Confirm Registration</button>
    </div>
  </div>
</template>

<style scoped>
.register-container {
  max-width: 600px;
  margin: 20px auto;
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

h2 {
  color: #333;
  margin-bottom: 20px;
}

.event-info {
  background-color: #fff;
  padding: 15px;
  border-radius: 6px;
  margin-bottom: 20px;
  border-left: 4px solid #42b983;
}

.event-info h3 {
  color: #42b983;
  margin-top: 0;
}

.register-form h4 {
  color: #333;
  margin-bottom: 15px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
  color: #555;
}

.form-group input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}

.register-btn {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.register-btn:hover {
  background-color: #3aa373;
}
</style>