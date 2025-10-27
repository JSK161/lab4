<script setup lang="ts">
import { onMounted } from 'vue'
import { enableNetworkError } from '@/utils/testNetworkError'

// Enable network errors immediately when this page loads
onMounted(() => {
  enableNetworkError()
  console.log('Network errors have been enabled. Now try clicking on any link that makes API calls.')
})
</script>
<template>
  <div class="network-error-test-container">
    <h1>Network Error Simulation Test</h1>
    <h2 style="color: #f39c12;">Network Errors are NOW ENABLED</h2>
    
    <p>Network error simulation has been automatically activated.</p>
    <p>Click on any of the links below to test the network error handling:</p>
    
    <div class="test-links">
      <router-link to="/">Home (Event List) - Should show network error</router-link>
      <router-link to="/event/1">Event Details - Should show network error</router-link>
      <router-link to="/register">Register Page - Basic page, won't show network error</router-link>
    </div>
    
    <div class="instructions">
      <h3>What should happen:</h3>
      <p>When you click on links that make API calls (like Home or Event Details), you should be redirected to the NetworkErrorView page.</p>
      <p>The Register page should still work since it doesn't make immediate API calls.</p>
    </div>
    
    <div class="reset-section">
      <h3>To reset:</h3>
      <p>To restore normal functionality, you'll need to manually disable the network error simulation:</p>
      <ul>
        <li>Go to <router-link to="/network-test">Network Test Page</router-link> and toggle the switch off</li>
        <li>OR reload the development server</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.network-error-test-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

h1 {
  color: #2c3e50;
  margin-bottom: 20px;
  font-size: 28px;
  text-align: center;
}

h2 {
  text-align: center;
  margin-bottom: 30px;
  padding: 10px;
  background-color: #fef5e7;
  border-radius: 4px;
}

h3 {
  color: #34495e;
  margin-bottom: 15px;
  font-size: 20px;
}

p {
  color: #34495e;
  line-height: 1.6;
  margin-bottom: 20px;
}

.test-links {
  background-color: #ecf0f1;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 30px;
}

.test-links a {
  display: block;
  margin-bottom: 10px;
  color: #3498db;
  text-decoration: none;
  font-size: 16px;
  padding: 12px;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.test-links a:hover {
  background-color: #3498db;
  color: white;
}

.instructions {
  background-color: #e8f4f8;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 30px;
  border-left: 4px solid #3498db;
}

.reset-section {
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid #95a5a6;
}

ul {
  padding-left: 25px;
  color: #555;
}

li {
  margin-bottom: 10px;
  line-height: 1.5;
}
</style>