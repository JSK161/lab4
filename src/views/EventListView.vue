import EventCard from '../components/EventCard.vue'
import EventInfo from '../components/EventInfo.vue'
import { type Event } from '../types'
import { ref, computed, onMounted, watchEffect, watch } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import EventService from '@/services/EventService'
<script setup lang="ts">

const events = ref<Event[] | null>(null)
const totalEvents = ref(0)

const props = defineProps({
  page: {
    type: Number,
    required: true
  },
  pageSize: {
    type: Number,
    required: false,
    default: 2
  }
})

const router = useRouter()

const handlePageSizeChange = (event: globalThis.Event) => {
  const target = event.target as HTMLSelectElement
  const newPageSize = parseInt(target.value)
  // 当页面大小改变时，重置到第一页
  router.push({
    name: 'event-list-view',
    query: { page: '1', pageSize: newPageSize.toString() }
  })
}
const page = computed(() => props.page)
const pageSize = computed(() => props.pageSize)
const hasNexPage = computed(() => {
  const totalPages = Math.ceil(totalEvents.value / 3)
  return page.value < totalPages
})

// 监听events数据变化
watch(events, (newValue, oldValue) => {
  console.log('events数据发生变化')
  console.log('旧值：', oldValue)
  console.log('新值：', newValue)
}, { deep: true })

onMounted(() => {
  console.log('组件已挂载，开始获取事件数据...')
  watchEffect(() => {
    console.log('获取第', page.value, '页的数据，每页显示', pageSize.value, '条')
    EventService.getEvents(3, page.value)
      .then((response) => {
        console.log('获取数据成功！')
        console.log('返回的数据：', response.data)
        console.log('事件数量：', response.data.length)
        events.value = response.data
        // 尝试获取总事件数，可能在不同位置
        totalEvents.value = response.headers['x-total-count'] || 0
        console.log('总事件数：', totalEvents.value)
        console.log('events状态已更新')
      })
      .catch((error) => {
          console.error('请求失败！错误信息：', error)
          if (error.response) {
            console.error('响应状态：', error.response.status)
            console.error('响应数据：', error.response.data)
          } else if (error.message && error.message.includes('Network Error')) {
            // Redirect to NetworkErrorView for network errors
            router.push({ name: 'network-error-view' })
          }
        })
        .finally(() => {
          console.log('请求完成')
        })
  })
})
</script>

<template>
  <h1>Events For Good</h1>
  <div class="register-button-container">
    <RouterLink :to="{ name: 'global-register-view' }" class="global-register-btn">
      Register for an Event
    </RouterLink>
  </div>
  <div class="page-size-selector">
    <label for="pageSize">每页显示: </label>
    <select id="pageSize" :value="pageSize" @change="handlePageSizeChange">
      <option value="2">2条</option>
      <option value="4">4条</option>
      <option value="6">6条</option>
    </select>
  </div>
  <div class="events">
    <div v-if="events" class="event-list">
      <div v-for="event in events" :key="event.id" class="event-container">
        <EventCard :event="event" />
        <EventInfo :event="event" />
        <div class="event-actions">
          <RouterLink 
            :to="{ 
              name: 'global-register-view', 
              query: { eventId: event.id } 
            }" 
            class="event-register-btn"
          >
            Register for this Event
          </RouterLink>
        </div>
      </div>
    </div>
    <div v-else class="loading">加载中...</div>
    <div class="pagination">
      <RouterLink 
        id="page-prev"
        :to="{ name: 'event-list-view', query: { page: page - 1, pageSize: pageSize } }"
        rel="prev"
        v-if="page != 1"
      >&#60; Prev Page</RouterLink>

      <RouterLink 
        id="page-next"
        :to="{ name: 'event-list-view', query: { page: page + 1, pageSize: pageSize } }"
        rel="next"
        v-if="hasNexPage"
      >Next Page &#62;</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.page-size-selector {
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.page-size-selector label {
  font-weight: 500;
  color: #333;
}

.page-size-selector select {
  padding: 6px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background-color: white;
  cursor: pointer;
}

h1 {
  color: #2c3e50;
  font-size: 28px;
  margin-bottom: 20px;
}

.register-button-container {
  margin-bottom: 25px;
  text-align: center;
}

.global-register-btn {
  background-color: #3498db;
  color: white;
  padding: 12px 30px;
  text-decoration: none;
  border-radius: 4px;
  font-weight: bold;
  display: inline-block;
  transition: background-color 0.3s;
}

.global-register-btn:hover {
  background-color: #2980b9;
  text-decoration: none;
}

.event-actions {
  margin-top: 15px;
  text-align: center;
}

.event-register-btn {
  background-color: #2ecc71;
  color: white;
  padding: 8px 16px;
  text-decoration: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: bold;
  transition: background-color 0.3s;
}

.event-register-btn:hover {
  background-color: #27ae60;
  text-decoration: none;
}

.events {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.pagination {
    display: flex;
    width: 290px;
  }
.pagination a {
  flex: 1;
  text-decoration: none;
  color: #2c3e50;
}

#page-prev {
  text-align: left;
}

#page-next {
  text-align: right;
}
</style>