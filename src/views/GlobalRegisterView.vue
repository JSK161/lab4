<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const eventId = ref(route.query.eventId as string || '')
const name = ref('')
const email = ref('')
const phone = ref('')

const register = () => {
  // 这里可以添加实际的注册逻辑
  console.log('Registering for event:', eventId.value)
  console.log('User info:', { name: name.value, email: email.value, phone: phone.value })
  
  // 注册成功后重定向
  if (eventId.value) {
    router.push({ 
      name: 'event-detail-view',
      params: { id: eventId.value } 
    })
  } else {
    router.push({ name: 'event-list-view' })
  }
}
</script>
<template>
  <div class="register-container">
    <h2>Event Registration</h2>
    
    <div class="event-info">
      <h3>Register for an Event</h3>
      <p v-if="eventId">You are registering for event ID: {{ eventId }}</p>
      <p>Complete the form below to register.</p>
    </div>
    
    <div class="register-form">
      <h4>Your Information</h4>
      
      <div class="form-group">
        <label for="eventId">Event ID (optional):</label>
        <input 
          type="text" 
          id="eventId" 
          v-model="eventId"
          placeholder="Enter event ID if you know it"
        >
      </div>
      
      <div class="form-group">
        <label for="name">Full Name:</label>
        <input 
          type="text" 
          id="name" 
          v-model="name"
          placeholder="Enter your full name" 
          required
        >
      </div>
      
      <div class="form-group">
        <label for="email">Email Address:</label>
        <input 
          type="email" 
          id="email" 
          v-model="email"
          placeholder="Enter your email" 
          required
        >
      </div>
      
      <div class="form-group">
        <label for="phone">Phone Number (optional):</label>
        <input 
          type="tel" 
          id="phone" 
          v-model="phone"
          placeholder="Enter your phone number"
        >
      </div>
      
      <button class="register-btn" @click="register">Register Now</button>
    </div>
  </div>
</template>

<style scoped>
.register-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

h2 {
  color: #2c3e50;
  margin-bottom: 30px;
  font-size: 28px;
  text-align: center;
}

h3 {
  color: #34495e;
  margin-bottom: 15px;
  font-size: 20px;
}

h4 {
  color: #34495e;
  margin-top: 30px;
  margin-bottom: 15px;
  font-size: 18px;
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
}

.event-info {
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 30px;
}

.event-info p {
  color: #555;
  line-height: 1.6;
  margin-bottom: 10px;
}

.register-form {
  background-color: #fff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #555;
  font-weight: bold;
}

.form-group input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.form-group input:focus {
  border-color: #3498db;
  outline: none;
  box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
}

.register-btn {
  background-color: #3498db;
  color: white;
  border: none;
  padding: 15px 30px;
  font-size: 16px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.3s;
  width: 100%;
  margin-top: 10px;
}

.register-btn:hover {
  background-color: #2980b9;
}
</style>