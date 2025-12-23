<script setup lang="ts">
definePageMeta({
  auth: { public: true },
  layout: 'default',
});
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-screen">
    <h1 class="text-4xl font-bold">404</h1>
    <p class="text-gray-500 mt-2">Page not found</p>
    <NuxtLink :to="{ name: 'index' }" class="mt-4 text-blue-500 hover:underline">
      Go to Home
    </NuxtLink>
  </div>
</template>
