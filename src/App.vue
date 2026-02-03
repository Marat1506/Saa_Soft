<template>
  <div id="app">
    <AccountsManager />
  </div>
</template>

<script setup lang="ts">
import AccountsManager from "./components/AccountsManager.vue";
</script>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 0;
  background-color: #f5f5f5;
  font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

#app {
  min-height: 100vh;
  padding: 20px 0;
}
</style>
