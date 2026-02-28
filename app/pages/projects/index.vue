<template>
  <ProfileLayout>
    <div class="space-y-8">
      <!-- Header -->
      <div class="flex items-start gap-4 mb-4">
        <div class="bg-primary/10 text-primary p-3 rounded-xl">
          <UIcon name="i-lucide-folder-git-2" class="w-8 h-8" />
        </div>
        <div>
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Meus Projetos</h1>
          <p class="text-gray-500 dark:text-gray-400">Coleção de trabalhos e experimentos que desenvolvi</p>
        </div>
      </div>

      <!-- Tabs -->
      <div class="flex items-center gap-6 border-b border-gray-200 dark:border-gray-800 pb-4">
        <div class="flex items-center gap-2 cursor-pointer bg-gray-100 dark:bg-gray-800/50 px-3 py-1.5 rounded-lg">
          <span class="text-sm font-medium text-gray-900 dark:text-gray-100">Todos (4)</span>
        </div>
        <div class="flex items-center gap-2 cursor-pointer text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors">
          <span class="text-sm font-medium">Live (2)</span>
        </div>
        <div class="flex items-center gap-2 cursor-pointer text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors">
          <span class="text-sm font-medium">In Progress (1)</span>
        </div>
      </div>

      <!-- Projects Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <!-- Card 1 -->
        <UCard class="hover:ring-primary-500/50 transition-shadow">
          <div class="flex items-start gap-4 mb-4">
            <UAvatar src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=100&q=80" alt="TaskFlow Pro" size="lg" />
            <div>
              <div class="flex items-center gap-3">
                <h3 class="font-bold text-gray-900 dark:text-white text-lg">TaskFlow Pro</h3>
                <UBadge color="success" variant="subtle" size="xs" class="px-2">Live</UBadge>
              </div>
              <p class="text-sm text-gray-500 dark:text-gray-400">Organize seu trabalho, liberte sua mente</p>
            </div>
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            Um gerenciador de tarefas moderno com quadros Kanban, automações inteligentes e integrações com as ferramentas que você já usa.
          </p>
          <div class="flex flex-wrap gap-2">
            <UBadge color="neutral" variant="soft">React</UBadge>
            <UBadge color="neutral" variant="soft">Node.js</UBadge>
            <UBadge color="neutral" variant="soft">MongoDB</UBadge>
            <UBadge color="neutral" variant="soft">Socket.io</UBadge>
            <UBadge color="neutral" variant="soft">+2</UBadge>
          </div>
        </UCard>

        <!-- Card 2 -->
        <UCard class="hover:ring-primary-500/50 transition-shadow">
          <div class="flex items-start gap-4 mb-4">
            <UAvatar src="https://images.unsplash.com/photo-1555066931436-c73262000081?auto=format&fit=crop&w=100&q=80" alt="CodeReview AI" size="lg" />
            <div>
              <div class="flex items-center gap-3">
                <h3 class="font-bold text-gray-900 dark:text-white text-lg">CodeReview AI</h3>
                <UBadge color="warning" variant="subtle" size="xs" class="px-2">In Progress</UBadge>
              </div>
              <p class="text-sm text-gray-500 dark:text-gray-400">Seu par de programação com superpoderes</p>
            </div>
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            Um assistente inteligente que analisa pull requests automaticamente, identifica code smells, sugere melhorias e documenta código.
          </p>
          <div class="flex flex-wrap gap-2">
            <UBadge color="neutral" variant="soft">Python</UBadge>
            <UBadge color="neutral" variant="soft">FastAPI</UBadge>
            <UBadge color="neutral" variant="soft">OpenAI</UBadge>
            <UBadge color="neutral" variant="soft">PostgreSQL</UBadge>
            <UBadge color="neutral" variant="soft">+2</UBadge>
          </div>
        </UCard>

        <!-- Card 3 -->
        <UCard class="hover:ring-primary-500/50 transition-shadow">
          <div class="flex items-start gap-4 mb-4">
            <UAvatar src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=100&q=80" alt="DevMetrics" size="lg" />
            <div>
              <div class="flex items-center gap-3">
                <h3 class="font-bold text-gray-900 dark:text-white text-lg">DevMetrics</h3>
                <UBadge color="success" variant="subtle" size="xs" class="px-2">Live</UBadge>
              </div>
              <p class="text-sm text-gray-500 dark:text-gray-400">Dados que transformam times</p>
            </div>
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            Dashboard de métricas para líderes técnicos que querem entender a saúde do time sem microgerenciar. Métricas DORA, lead time, cycle time.
          </p>
          <div class="flex flex-wrap gap-2">
            <UBadge color="neutral" variant="soft">TypeScript</UBadge>
            <UBadge color="neutral" variant="soft">Next.js</UBadge>
            <UBadge color="neutral" variant="soft">PostgreSQL</UBadge>
            <UBadge color="neutral" variant="soft">Prisma</UBadge>
            <UBadge color="neutral" variant="soft">+2</UBadge>
          </div>
        </UCard>

        <!-- Card 4 -->
        <UCard class="hover:ring-primary-500/50 transition-shadow">
          <div class="flex items-start gap-4 mb-4">
            <UAvatar src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=100&q=80" alt="API Gateway" size="lg" />
            <div>
              <div class="flex items-center gap-3">
                <h3 class="font-bold text-gray-900 dark:text-white text-lg">API Gateway</h3>
                <UBadge color="neutral" variant="subtle" size="xs" class="px-2">Archived</UBadge>
              </div>
              <p class="text-sm text-gray-500 dark:text-gray-400">Uma porta de entrada, infinitas possibilidades</p>
            </div>
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            Gateway unificado para arquiteturas de microserviços. Integrações corporativas de rate limiting, autenticação, logging e circuit breaker.
          </p>
          <div class="flex flex-wrap gap-2">
            <UBadge color="neutral" variant="soft">Go</UBadge>
            <UBadge color="neutral" variant="soft">Redis</UBadge>
            <UBadge color="neutral" variant="soft">Docker</UBadge>
            <UBadge color="neutral" variant="soft">Prometheus</UBadge>
            <UBadge color="neutral" variant="soft">+2</UBadge>
          </div>
        </UCard>
      </div>
    </div>
  </ProfileLayout>
</template>

<script setup lang="ts">
import ProfileLayout from '~/components/ProfileLayout.vue'
</script>
