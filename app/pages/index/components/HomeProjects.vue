<template>
  <div class="space-y-4">
    <UCard>
      <h3 class="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">Meus Projetos</h3>
    </UCard>
    
    <div class="flex flex-col gap-3">
      <!-- Project 1 -->
      <UCard 
        class="hover:ring-primary-500/50 transition-shadow cursor-pointer"
        :ui="{ body: 'p-4' }"
      >
        <div class="flex items-start gap-3">
          <UAvatar src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=100&q=80" alt="TaskFlow Pro" class="shrink-0" />
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between mb-1">
              <span class="font-bold text-sm text-gray-900 dark:text-white truncate">TaskFlow Pro</span>
              <UIcon name="i-lucide-rocket" class="w-3.5 h-3.5 text-success" />
            </div>
            <p class="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">Organize seu trabalho, libere tempo</p>
          </div>
        </div>
      </UCard>

      <!-- Project 2 -->
      <UCard 
        class="hover:ring-primary-500/50 transition-shadow cursor-pointer"
        :ui="{ body: 'p-4' }"
      >
        <div class="flex items-start gap-3">
          <UAvatar src="https://images.unsplash.com/photo-1555066931436-c73262000081?auto=format&fit=crop&w=100&q=80" alt="CodeReview AI" class="shrink-0" />
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between mb-1">
              <span class="font-bold text-sm text-gray-900 dark:text-white truncate">CodeReview AI</span>
              <UIcon name="i-lucide-clock" class="w-3.5 h-3.5 text-warning" />
            </div>
            <p class="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">Seu par de programação com IA</p>
          </div>
        </div>
      </UCard>

      <!-- Project 3 -->
      <UCard 
        class="hover:ring-primary-500/50 transition-shadow cursor-pointer"
        :ui="{ body: 'p-4' }"
      >
        <div class="flex items-start gap-3">
          <UAvatar src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=100&q=80" alt="DevMetrics" class="shrink-0" />
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between mb-1">
              <span class="font-bold text-sm text-gray-900 dark:text-white truncate">DevMetrics</span>
              <UIcon name="i-lucide-rocket" class="w-3.5 h-3.5 text-success" />
            </div>
            <p class="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">Dados que transformam times</p>
          </div>
        </div>
      </UCard>
      
      <!-- Project 4 -->
      <UCard 
        class="hover:ring-primary-500/50 transition-shadow cursor-pointer"
        :ui="{ body: 'p-4' }"
      >
        <div class="flex items-start gap-3">
          <UAvatar src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=100&q=80" alt="API Gateway" class="shrink-0" />
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between mb-1">
              <span class="font-bold text-sm text-gray-900 dark:text-white truncate">API Gateway</span>
              <UIcon name="i-lucide-box" class="w-3.5 h-3.5 text-gray-400" />
            </div>
            <p class="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">Uma porta de entrada segura</p>
          </div>
        </div>
      </UCard>
    </div>
  </div>
</template>

<script setup lang="ts">
// Projects setup
</script>
