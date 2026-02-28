<template>
  <div class="space-y-6">
    <!-- Header -->
     <UCard>
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Feed de Atividades</h1>
          <p class="text-sm text-gray-500 dark:text-gray-400">Acompanhe minha jornada no desenvolvimento</p>
        </div>
        <UButton
          color="neutral"
          variant="soft"
          icon="i-lucide-sparkles"
          class="hidden sm:flex"
        >
          5 posts
        </UButton>
      </div>
    </UCard>

    <!-- Feed Post -->
    <UCard>
      <div class="flex items-start gap-4 mb-4">
        <UAvatar src="https://avatars.githubusercontent.com/u/739984?v=4" alt="Lucas Dev" />
        <div>
          <div class="flex items-center gap-2">
            <span class="font-bold text-gray-900 dark:text-white text-sm">Lucas Dev</span>
            <span class="text-sm text-gray-500 dark:text-gray-400">@lucasdev</span>
            <span class="text-sm text-gray-300 dark:text-gray-600">&middot;</span>
            <span class="text-sm text-gray-500 dark:text-gray-400">15 de jan.</span>
          </div>
          <UBadge color="primary" variant="subtle" size="sm" class="mt-1">Projeto</UBadge>
        </div>
      </div>

      <div class="mb-4 text-gray-900 dark:text-gray-100 text-sm leading-relaxed">
        🚀 Finalmente lancei o TaskFlow Pro em produção! Foram 3 meses de desenvolvimento intenso, mas valeu cada linha de código. O feedback dos primeiros usuários está sendo incrível.
      </div>

      <div class="rounded-xl overflow-hidden mb-4 ring-1 ring-gray-200 dark:ring-gray-800">
        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80" alt="Dashboard" class="w-full h-auto object-cover" />
      </div>

      <div class="flex items-center justify-between text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-800 pt-4">
        <div class="flex items-center gap-6">
          <button class="flex items-center gap-2 hover:text-primary transition-colors text-sm">
            <UIcon name="i-lucide-heart" class="w-4 h-4" />
            <span>42</span>
          </button>
          <button class="flex items-center gap-2 hover:text-primary transition-colors text-sm">
            <UIcon name="i-lucide-message-circle" class="w-4 h-4" />
            <span>8</span>
          </button>
        </div>
        <button class="hover:text-primary transition-colors">
          <UIcon name="i-lucide-share-2" class="w-4 h-4" />
        </button>
      </div>
    </UCard>
  </div>
</template>

<script setup lang="ts">
// Feed setup
</script>
