<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import EventService from '@/services/EventService'
import { networkSimulator } from '@/services/EventService'

const router = useRouter()

onMounted(() => {
  // Explicitly enable network error simulation
  console.log('Current network simulation state:', networkSimulator.simulateError)
  console.log('Forcing network errors on')
  networkSimulator.simulateError = true
  console.log('Network simulation now:', networkSimulator.simulateError)
  
  // Immediately try to fetch data
  console.log('Attempting to fetch events data...')
  EventService.getEvents(1, 1)
    .then(() => {
      console.log('SHOULD NOT GET HERE - Request succeeded unexpectedly')
    })
    .catch((error) => {
      console.log('Caught error as expected:', error.message)
      // Manually redirect to network error page to test
      router.push({ name: 'network-error-view' })
    })
})
</script>

<template>
  <div class="direct-test-container">
    <h1>Direct Network Error Test</h1>
    <p>This page should automatically redirect to the NetworkErrorView if network error simulation is working.</p>
    <p>If you're seeing this, something might not be working correctly.</p>
    
    <div class="debug-info">
      <h3>Debug Information</h3>
      <p>Please check the browser console for detailed logs.</p>
    </div>
  </div>
</template>

<style scoped>
.direct-test-container {
  max-width: 600px;
  margin: 50px auto;
  text-align: center;
  padding: 20px;
  font-family: Arial, sans-serif;
}

h1 {
  color: #e74c3c;
  margin-bottom: 20px;
}

p {
  color: #34495e;
  line-height: 1.6;
  margin-bottom: 15px;
}

.debug-info {
  margin-top: 30px;
  padding: 15px;
  background-color: #f8f9fa;
  border-radius: 4px;
}

h3 {
  color: #7f8c8d;
  font-size: 16px;
}
</style>