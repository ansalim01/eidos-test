<script setup>
import Sidebar from './components/Sidebar.vue'
import SessionsTable from '@/views/SessionsTable.vue'
import { ref } from 'vue'

const collapsed = ref(false)
</script>

<template>
  <div class="wrapper">
    <Sidebar v-model:collapsed="collapsed" />
    <div style="background: #f5f6fa; overflow: auto;">
      <SessionsTable />
    </div>
  </div>
</template>

<style lang="scss">
.wrapper {
  width: 100vw;
  height: 100vh;
  display: flex;
  overflow: hidden;
  gap: 8px;
}
</style>
