<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    resource: string
  }>(),
  {
    resource: 'page'
  }
)
</script>
<template>
  <div class="not-found">
    <h1>Oops!</h1>
    <h3>The {{ resource }} you're looking for is not here.</h3>
    <router-link :to="{ name: 'event-list-view' }">Back to the home page</router-link>
  </div>
</template>

<style scoped>
.not-found {
  max-width: 600px;
  margin: 50px auto;
  text-align: center;
  padding: 20px;
}

h1 {
  color: #e74c3c;
  font-size: 36px;
}

h3 {
  color: #34495e;
  margin: 20px 0;
}

a {
  color: #3498db;
  text-decoration: none;
  font-weight: bold;
}

a:hover {
  text-decoration: underline;
}
</style>