<script setup lang="ts">
import { useEventStore } from '@/stores/event'
import { storeToRefs } from 'pinia'
import { RouterLink, RouterView } from 'vue-router'

const store = useEventStore()
const { event } = storeToRefs(store)
</script>
<template>
  <div>
    <h1>{{ event?.title || 'Event' }}</h1>
    <nav>
      <RouterLink :to="{ name: 'event-detail-view' }">Details</RouterLink>
      |
      <RouterLink :to="{ name: 'event-register-view' }">Register</RouterLink>
      |
      <RouterLink :to="{ name: 'event-edit-view' }">Edit</RouterLink>
    </nav>
    
    <!-- 始终渲染RouterView -->
    <RouterView :event="event" />
  </div>
</template>

<style scoped>
</style>