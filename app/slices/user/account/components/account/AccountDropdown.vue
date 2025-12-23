<script setup lang="ts">
const accountStore = useAccountStore();
const router = useRouter();

const user = computed(() => accountStore.getUser);

const initials = computed(() => {
  if (!user.value) return '';
  const name = user.value.name || user.value.email || '';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
});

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

const handleNavigate = (link: string) => {
  router.push({ name: link });
};

const handleLogout = () => {
  router.push({ name: pages.logout });
};

onMounted(() => {
  if (!accountStore.getUser) {
    accountStore.fetchAccount();
  }
});
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <button
        class="flex items-center gap-2 rounded-full hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        <Avatar class="h-8 w-8">
          <AvatarImage v-if="user?.avatar" :src="user.avatar" :alt="user?.name || 'User'" />
          <AvatarFallback class="bg-muted text-muted-foreground text-xs">
            <Icon v-if="!initials" name="User" class="h-4 w-4" />
            <span v-else>{{ initials }}</span>
          </AvatarFallback>
        </Avatar>
      </button>
    </DropdownMenuTrigger>
    <DropdownMenuContent class="w-56" align="end">
      <DropdownMenuLabel class="font-normal">
        <div class="flex flex-col space-y-1">
          <p class="text-sm font-medium leading-none">{{ user?.name || 'User' }}</p>
          <p class="text-xs leading-none text-muted-foreground">{{ user?.email }}</p>
        </div>
      </DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem
          v-for="item in menuItems"
          :key="item.id"
          class="cursor-pointer"
          @click="handleNavigate(item.link)"
        >
          <Icon :name="item.icon" class="mr-2 h-4 w-4" />
          <span>{{ item.title }}</span>
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem class="cursor-pointer text-destructive focus:text-destructive" @click="handleLogout">
        <Icon name="LogOut" class="mr-2 h-4 w-4" />
        <span>Sign out</span>
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
