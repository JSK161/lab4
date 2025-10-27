<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useMessageStore } from '@/stores/message'
import { storeToRefs } from 'pinia'

const router = useRouter()
const pageSize = ref(2)
const store = useMessageStore()
const { message } = storeToRefs(store)

// 监听页面大小变化，更新查询参数
watch(pageSize, (newSize) => {
  // 当页面大小改变时，重置到第1页
  router.push({ query: { page: '1', pageSize: newSize.toString() } })
})
</script>

<template>
  <div id="layout">
    <header>
      <div id="flashMessage" v-if="message">
        <h4>{{ message }}</h4>
      </div>
      <div class="wrapper">
        <nav>
              <RouterLink to="/">Event</RouterLink> |
              <RouterLink to="/students">Students</RouterLink> |
              <RouterLink to="/about">About</RouterLink>
            </nav>
            <div class="page-size-selector">
              <label for="pageSize">Page Size:</label>
              <select id="pageSize" v-model.number="pageSize">
                <option value="1">1 per page</option>
                <option value="2">2 per page</option>
                <option value="3">3 per page</option>
                <option value="4">4 per page</option>
              </select>
            </div>
      </div>
    </header>

    <!-- 路由视图组件 -->
    <RouterView />
  </div>
</template>

<style>
#layout {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}
.wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  flex-wrap: wrap;
  gap: 15px;
}
nav {
  padding: 30px;
}
nav a {
  font-weight: bold;
  color: #2c3e50;
  text-decoration: none;
}
nav a:first-child {
  color: #42b983;
}

.page-size-selector {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  padding-right: 30px;
}

.page-size-selector select {
  padding: 6px 10px;
  border: 1px solid #ced4da;
  border-radius: 4px;
  background-color: white;
}

  h2 {
    font-size: 20px;
  }

  @keyframes yellofade {
    from {
      background-color: yellow;
    }
    to {
      background-color: transparent;
    }
  }
  
  #flashMessage {
    animation: yellofade 3s ease-in-out;
  }
</style>
