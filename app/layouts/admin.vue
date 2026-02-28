<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()

const navigation = [
  { name: 'Dashboard', to: '/admin', icon: 'lucide:layout-dashboard' },
  { name: 'Meu Perfil', to: '/admin/profile', icon: 'lucide:user' },
  { name: 'Projetos', to: '/admin/projects', icon: 'lucide:folder-dot' },
  { name: 'Posts', to: '/admin/posts', icon: 'lucide:file-text' },
  { name: 'Configurações', to: '/admin/settings', icon: 'lucide:settings' },
]

const isCurrentRoute = (path: string) => {
  if (path === '/admin') {
    return route.path === '/admin'
  }
  return route.path.startsWith(path)
}
</script>

<template>
  <div class="min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans text-zinc-900 dark:text-zinc-100 flex">
    
    <!-- Sidebar -->
    <aside class="w-64 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 fixed h-screen flex flex-col">
      
      <!-- Brand -->
      <div class="h-16 flex items-center px-6 border-b border-zinc-100 dark:border-zinc-800/50">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-sm">
            <UIcon name="lucide:command" class="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 class="font-bold text-sm tracking-tight text-zinc-900 dark:text-white leading-tight">DevFolio</h1>
            <p class="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium uppercase tracking-wider">Admin Panel</p>
          </div>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <NuxtLink 
          v-for="item in navigation" 
          :key="item.name" 
          :to="item.to"
          class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative"
          :class="[
            isCurrentRoute(item.to) 
              ? 'bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400' 
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
          ]"
        >
          <UIcon 
            :name="item.icon" 
            class="w-5 h-5 transition-colors"
            :class="[
              isCurrentRoute(item.to) 
                ? 'text-purple-600 dark:text-purple-400' 
                : 'text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-600 dark:group-hover:text-zinc-400'
            ]"
          />
          {{ item.name }}
        </NuxtLink>
      </nav>

      <!-- Footer Actions -->
      <div class="p-4 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
        <NuxtLink 
          to="/"
          class="flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white bg-zinc-50 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors border border-zinc-200 dark:border-zinc-700/50"
        >
          <UIcon name="lucide:chevron-left" class="w-4 h-4" />
          Voltar ao site
        </NuxtLink>

        <!-- User Profile -->
        <div class="flex items-center justify-between px-2 pt-2">
          <div class="flex items-center gap-3">
            <UAvatar 
              src="https://avatars.githubusercontent.com/u/739984?v=4" 
              alt="Alex Silva" 
              size="sm" 
              class="ring-2 ring-white dark:ring-zinc-900 shadow-sm"
            />
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-zinc-900 dark:text-white truncate">Alex Silva</p>
              <p class="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">admin</p>
            </div>
          </div>
          <button class="p-1.5 text-zinc-400 hover:text-red-500 dark:hover:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
            <UIcon name="lucide:log-out" class="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 pl-64 flex flex-col min-h-screen">
      <div class="flex-1 p-8 max-w-7xl mx-auto w-full">
        <slot />
      </div>
    </main>

  </div>
</template>
