<script setup lang="ts">
definePageMeta({
  layout: 'admin',
})

const stats = [
  {
    name: 'Visualizações',
    value: '12.4k',
    change: '+12%',
    trend: 'up',
    icon: 'lucide:eye',
    iconClass: 'text-blue-500',
    bgClass: 'bg-blue-50 dark:bg-blue-500/10',
    trendClass: 'text-emerald-500 dark:text-emerald-400'
  },
  {
    name: 'Projetos',
    value: '4',
    change: '+1',
    trend: 'up',
    icon: 'lucide:folder-code',
    iconClass: 'text-teal-500',
    bgClass: 'bg-teal-50 dark:bg-teal-500/10',
    trendClass: 'text-emerald-500 dark:text-emerald-400'
  },
  {
    name: 'Posts',
    value: '8',
    change: '+3',
    trend: 'up',
    icon: 'lucide:file-text',
    iconClass: 'text-purple-500',
    bgClass: 'bg-purple-50 dark:bg-purple-500/10',
    trendClass: 'text-emerald-500 dark:text-emerald-400'
  },
  {
    name: 'Engajamento',
    value: '89%',
    change: '+5%',
    trend: 'up',
    icon: 'lucide:trending-up',
    iconClass: 'text-amber-500',
    bgClass: 'bg-amber-50 dark:bg-amber-500/10',
    trendClass: 'text-emerald-500 dark:text-emerald-400'
  }
]

const recentActivity = [
  {
    id: 1,
    title: 'Como implementei auth JWT em Go',
    type: 'post',
    time: '2 horas atrás',
    icon: 'lucide:file-text',
    color: 'purple'
  },
  {
    id: 2,
    title: 'TaskFlow Pro atualizado para v2.0',
    type: 'project',
    time: '5 horas atrás',
    icon: 'lucide:folder-code',
    color: 'teal'
  },
  {
    id: 3,
    title: 'Bug Solved: Memory leak no React',
    type: 'post',
    time: '1 dia atrás',
    icon: 'lucide:file-text',
    color: 'purple'
  },
  {
    id: 4,
    title: 'CodeReview AI adicionado',
    type: 'project',
    time: '3 dias atrás',
    icon: 'lucide:folder-code',
    color: 'teal'
  }
]
</script>

<template>
  <div class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    
    <!-- Header -->
    <header>
      <h1 class="text-2xl font-bold text-zinc-900 dark:text-white tracking-tight mb-1">Dashboard</h1>
      <p class="text-sm text-zinc-500 dark:text-zinc-400 font-medium">Bem-vindo de volta! Aqui está o resumo do seu portfólio.</p>
    </header>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div 
        v-for="stat in stats" 
        :key="stat.name"
        class="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200/80 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
      >
        <div class="flex justify-between items-start mb-4">
          <div :class="['w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110', stat.bgClass]">
            <UIcon :name="stat.icon" :class="['w-5 h-5', stat.iconClass]" />
          </div>
          <div :class="['flex items-center gap-1.5 text-xs font-semibold px-2 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10', stat.trendClass]">
            {{ stat.change }}
            <UIcon name="lucide:arrow-up-right" class="w-3.5 h-3.5" />
          </div>
        </div>
        
        <div>
          <h3 class="text-2xl font-bold text-zinc-900 dark:text-white mb-1">{{ stat.value }}</h3>
          <p class="text-sm text-zinc-500 dark:text-zinc-400 font-medium">{{ stat.name }}</p>
        </div>
      </div>
    </div>

    <!-- Main Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- Quick Actions -->
      <div class="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-zinc-200/80 dark:border-zinc-800 shadow-sm lg:col-span-1">
        <h2 class="text-base font-bold text-zinc-900 dark:text-white mb-4">Ações Rápidas</h2>
        <div class="space-y-3">
          <button class="w-full group flex items-center justify-between p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700 transition-all">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                <UIcon name="lucide:file-text" class="w-4 h-4" />
              </div>
              <span class="text-sm font-semibold text-zinc-700 dark:text-zinc-200">Novo Post</span>
            </div>
            <UIcon name="lucide:plus" class="w-5 h-5 text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors" />
          </button>

          <button class="w-full group flex items-center justify-between p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700 transition-all">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-xl bg-teal-100 dark:bg-teal-500/20 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                <UIcon name="lucide:folder-code" class="w-4 h-4" />
              </div>
              <span class="text-sm font-semibold text-zinc-700 dark:text-zinc-200">Novo Projeto</span>
            </div>
            <UIcon name="lucide:plus" class="w-5 h-5 text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors" />
          </button>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-zinc-200/80 dark:border-zinc-800 shadow-sm lg:col-span-2">
        <h2 class="text-base font-bold text-zinc-900 dark:text-white mb-4">Atividade Recente</h2>
        
        <div class="space-y-3">
          <div 
            v-for="activity in recentActivity" 
            :key="activity.id"
            class="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50/50 dark:bg-zinc-800/30 border border-zinc-100 dark:border-zinc-800/80 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
          >
            <!-- Icon -->
            <div 
              class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              :class="{
                'bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400': activity.color === 'purple',
                'bg-teal-50 dark:bg-teal-500/10 text-teal-600 dark:text-teal-400': activity.color === 'teal'
              }"
            >
              <UIcon :name="activity.icon" class="w-5 h-5" />
            </div>

            <!-- Content -->
            <div class="flex-1 min-w-0">
              <h4 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate mb-0.5">{{ activity.title }}</h4>
              <div class="flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                <UIcon name="lucide:clock" class="w-3.5 h-3.5" />
                <span>{{ activity.time }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>
