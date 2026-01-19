<template>
  <div id="app">
    <!-- 路由出口：所有页面组件将在这里渲染 -->
    <router-view />
  </div>
</template>

<script setup>
// 入口组件无需额外逻辑，仅提供路由渲染容器
</script>

<style scoped>
/* 全局基础样式 */
#app {
  min-height: 100vh;
  background-color: #f5f7fa;
}
</style>