<template>
  <ProfileLayout>
    <div class="space-y-8">
      <!-- Header -->
      <div class="flex items-start gap-4 mb-4">
        <div class="bg-primary/10 text-primary p-3 rounded-xl">
          <UIcon name="i-lucide-message-square" class="w-8 h-8" />
        </div>
        <div>
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Contato</h1>
          <p class="text-gray-500 dark:text-gray-400">Vamos conversar sobre seu próximo projeto</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Main Info Content: Contact Form -->
        <div class="lg:col-span-2">
          <UCard :ui="{ body: 'p-6 lg:p-8 w-full' }">
            <form class="flex flex-col gap-6" @submit.prevent>
              <UFormGroup label="Nome">
                <UInput placeholder="Seu nome" size="lg" class="w-full" />
              </UFormGroup>
                
              <UFormGroup label="Email">
                <UInput type="email" placeholder="seu@email.com" size="lg" class="w-full" />
              </UFormGroup>

              <!-- Assunto -->
              <UFormGroup label="Assunto">
                <UInput placeholder="Sobre o que você quer conversar?" size="lg" class="w-full" />
              </UFormGroup>

              <!-- Mensagem -->
              <UFormGroup label="Mensagem">
                <UTextarea placeholder="Escreva sua mensagem aqui..." :rows="6" size="lg" class="w-full" />
              </UFormGroup>

              <UButton type="submit" block size="lg" class="w-full" icon="i-lucide-send">
                Enviar mensagem
              </UButton>
            </form>
          </UCard>
        </div>

        <!-- Sidebar Info Content: Informações -->
        <div class="lg:col-span-1">
          <UCard :ui="{ body: 'p-6' }">
             <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-6">Informações</h2>
             
             <div class="space-y-6">
                <!-- Email Info -->
                <div class="flex items-start gap-4">
                  <div class="bg-gray-100 dark:bg-gray-800 p-2.5 rounded-lg text-gray-500 dark:text-gray-400">
                    <UIcon name="i-lucide-mail" class="w-5 h-5" />
                  </div>
                  <div>
                    <h3 class="font-bold text-sm text-gray-900 dark:text-white">Email</h3>
                    <p class="text-sm text-primary">lucas@devfolio.com</p>
                  </div>
                </div>

                <!-- Location Info -->
                <div class="flex items-start gap-4">
                  <div class="bg-gray-100 dark:bg-gray-800 p-2.5 rounded-lg text-gray-500 dark:text-gray-400">
                    <UIcon name="i-lucide-map-pin" class="w-5 h-5" />
                  </div>
                  <div>
                    <h3 class="font-bold text-sm text-gray-900 dark:text-white">Localização</h3>
                    <p class="text-sm text-gray-500 dark:text-gray-400">São Paulo, Brasil</p>
                  </div>
                </div>

                <USeparator />
                
                <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  Estou disponível para projetos freelance, consultoria e oportunidades full-time.
                  Respondo normalmente em até 24 horas.
                </p>
             </div>
          </UCard>
        </div>
      </div>
    </div>
  </ProfileLayout>
</template>

<script setup lang="ts">
import ProfileLayout from '~/components/ProfileLayout.vue'
</script>
