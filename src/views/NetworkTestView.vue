<script setup lang="ts">
import { ref } from 'vue'
import { networkSimulator, toggleNetworkError as toggleError, setNetworkError } from '@/services/EventService'

const isNetworkErrorEnabled = ref(false)

// Update the simulation flag when toggled
const toggleNetworkError = () => {
  isNetworkErrorEnabled.value = toggleError()
}

// Set initial state
isNetworkErrorEnabled.value = networkSimulator.simulateError
</script>
<template>
  <div class="network-test-container">
    <h2>Network Error Testing</h2>
    <p>Use this page to test the network error handling without disconnecting from the internet.</p>
    
    <div class="test-controls">
      <label class="switch">
        <input type="checkbox" v-model="isNetworkErrorEnabled" @change="toggleNetworkError">
        <span class="slider round"></span>
      </label>
      <span class="toggle-label">{{ isNetworkErrorEnabled ? 'Network Errors Enabled' : 'Network Errors Disabled' }}</span>
    </div>
    
    <div class="instructions">
      <h3>Testing Instructions:</h3>
      <ol>
        <li>Toggle the switch to enable network errors</li>
        <li>Click on any link that makes API calls (like event details)</li>
        <li>You should see the NetworkErrorView page</li>
        <li>Toggle off to restore normal functionality</li>
      </ol>
    </div>
    
    <div class="test-links">
      <h3>Quick Test Links:</h3>
      <router-link to="/">Home (Event List)</router-link>
      <router-link to="/event/1">Event Details</router-link>
      <router-link to="/register">Register Page</router-link>
    </div>
  </div>
</template>

<style scoped>
.network-test-container {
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

p {
  color: #34495e;
  line-height: 1.6;
  margin-bottom: 20px;
}

.test-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 30px 0;
}

.toggle-label {
  margin-left: 15px;
  font-size: 18px;
  font-weight: bold;
  color: #34495e;
}

/* Switch styles */
.switch {
  position: relative;
  display: inline-block;
  width: 60px;
  height: 34px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: .4s;
}

.slider:before {
  position: absolute;
  content: "";
  height: 26px;
  width: 26px;
  left: 4px;
  bottom: 4px;
  background-color: white;
  transition: .4s;
}

input:checked + .slider {
  background-color: #f39c12;
}

input:checked + .slider:before {
  transform: translateX(26px);
}

.slider.round {
  border-radius: 34px;
}

.slider.round:before {
  border-radius: 50%;
}

.instructions {
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 30px;
}

.instructions h3 {
  color: #34495e;
  margin-bottom: 15px;
  font-size: 20px;
}

.instructions ol {
  padding-left: 25px;
  color: #555;
}

.instructions li {
  margin-bottom: 10px;
  line-height: 1.5;
}

.test-links {
  background-color: #ecf0f1;
  padding: 20px;
  border-radius: 8px;
}

.test-links h3 {
  color: #34495e;
  margin-bottom: 15px;
  font-size: 20px;
}

.test-links a {
  display: block;
  margin-bottom: 10px;
  color: #3498db;
  text-decoration: none;
  font-size: 16px;
  padding: 8px 12px;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.test-links a:hover {
  background-color: #3498db;
  color: white;
}
</style>