<template>
  <div class="space-y-6">
    <!-- Profile Card -->
    <UCard class="text-center" :ui="{ body: 'flex flex-col items-center' }">
      <div class="flex flex-col items-center">
        <UAvatar
          src="https://avatars.githubusercontent.com/u/739984?v=4"
          alt="Lucas Dev"
          size="3xl"
          class="mb-4 ring-2 ring-primary/20 p-1"
        />
        <h2 class="text-xl font-bold text-gray-900 dark:text-white">Lucas Dev</h2>
        <p class="text-sm text-primary font-medium mb-4">Fullstack Developer</p>
        
        <p class="text-sm text-gray-500 dark:text-gray-400 mb-6 max-w-xs">
          Apaixonado por código limpo, arquitetura de software e café forte. Construindo o futuro uma linha de cada vez.
        </p>

        <div class="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 mb-6">
          <UIcon name="i-lucide-map-pin" class="w-4 h-4" />
          <span>São Paulo, Brasil</span>
        </div>

        <div class="flex items-center justify-center gap-2">
          <UButton icon="i-simple-icons-github" color="neutral" variant="soft" />
          <UButton icon="i-simple-icons-linkedin" color="neutral" variant="soft" />
          <UButton icon="i-simple-icons-twitter" color="neutral" variant="soft" />
        </div>
      </div>
    </UCard>

    <!-- Tech Stack Card -->
    <UCard>
      <h3 class="text-sm font-bold text-gray-900 dark:text-white mb-4 uppercase tracking-wider">Tech Stack</h3>
      <div class="flex flex-wrap gap-2">
        <UBadge color="info" variant="soft">TypeScript</UBadge>
        <UBadge color="info" variant="soft">React</UBadge>
        <UBadge color="success" variant="soft">Node.js</UBadge>
        <UBadge color="primary" variant="soft">PostgreSQL</UBadge>
        <UBadge color="info" variant="soft">Docker</UBadge>
        <UBadge color="warning" variant="soft">AWS</UBadge>
      </div>
    </UCard>

    <UButton
      block
      color="neutral"
      variant="outline"
      icon="i-lucide-settings"
      class="border-dashed"
    >
      Painel Admin
    </UButton>
  </div>
</template>

<script setup lang="ts">
// Profile setup
</script>
