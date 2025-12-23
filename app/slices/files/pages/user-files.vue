<script setup lang="ts">
definePageMeta({
  layout: 'account',
});
</script>

<template>
  <PageTitle title="My Files" subtitle="Your personal files securely stored on S3." />
  <FileUserProvider />
</template>
