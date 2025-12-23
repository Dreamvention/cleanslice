<script setup lang="ts">
const route = useRoute();

const menuItems = [
  {
    id: 'account',
    title: 'Account',
    link: pages.account,
    icon: 'User',
  },
  {
    id: 'myFiles',
    title: 'My Files',
    link: pages.userFiles,
    icon: 'File',
  },
  {
    id: 'teams',
    title: 'Teams',
    link: pages.teams,
    icon: 'Users',
  },
];

const getMenuItems = computed(() => {
  return menuItems.map((item) => ({
    ...item,
    active: route?.name?.toString() === item.link,
  }));
});
</script>

<template>
  <div>
    <h4 class="mb-1 rounded-md px-2 py-1 text-sm font-semibold">Account</h4>

    <div class="grid grid-flow-row auto-rows-max text-sm">
      <nuxt-link
        v-for="item in getMenuItems"
        :key="item.id"
        :to="{ name: item.link }"
        class="group flex w-full items-center gap-2 rounded-md border border-transparent px-2 py-1 text-muted-foreground hover:text-foreground"
        :class="{ '!font-semibold !text-foreground': item.active }"
        aria-current="page"
      >
        <Icon :name="item.icon" class="h-4 w-4" />
        {{ $t(item.title) }}
      </nuxt-link>
    </div>
  </div>
</template>
