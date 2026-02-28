<template>
  <ProfileLayout>
    <div class="space-y-8">
      <!-- Header -->
      <div class="flex items-start gap-4 mb-4">
        <div class="bg-primary/10 text-primary p-3 rounded-xl">
          <UIcon name="i-lucide-user" class="w-8 h-8" />
        </div>
        <div>
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Sobre Mim</h1>
          <p class="text-gray-500 dark:text-gray-400">Conheça minha história e habilidades</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Main Info Content -->
        <div class="lg:col-span-2 space-y-8">
          
          <!-- Quem Sou Eu Box -->
          <UCard :ui="{ body: 'p-6 lg:p-8' }">
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-6">Quem sou eu</h2>
            
            <div class="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
              <p>Sou um desenvolvedor fullstack apaixonado por criar experiências digitais excepcionais.</p>
              <p>
                Com mais de 6 anos de experiência, já trabalhei em startups ágeis e grandes empresas,
                sempre focado em código limpo, arquitetura escalável e entrega de valor.
              </p>
              <p>
                Acredito que bom software é construído com atenção aos detalhes, comunicação clara
                e uma dose saudável de curiosidade. Quando não estou codando, você me encontra
                explorando novas tecnologias, contribuindo para open source ou tomando um café forte.
              </p>
            </div>
          </UCard>

          <!-- Timeline Trajetória Box -->
          <UCard :ui="{ body: 'p-6 lg:p-8' }">
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-6">Trajetória</h2>
            
            <div class="relative border-l-2 border-primary/20 ml-3 md:ml-4 space-y-8 py-2">
              
              <!-- Item 1 -->
              <div class="relative pl-6 md:pl-8">
                <div class="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white dark:bg-gray-900 border-2 border-primary"></div>
                <div class="flex items-center gap-3 mb-2">
                  <span class="text-primary font-bold">2024</span>
                  <UBadge color="primary" variant="subtle" size="xs">
                    <UIcon name="i-lucide-briefcase" class="w-3 h-3 mr-1" />
                    Trabalho
                  </UBadge>
                </div>
                <h3 class="font-bold text-gray-900 dark:text-white text-lg">Tech Lead @ StartupXYZ</h3>
                <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Liderando o time de desenvolvimento na criação de produtos inovadores com foco em performance e escalabilidade.
                </p>
              </div>

              <!-- Item 2 -->
              <div class="relative pl-6 md:pl-8">
                <div class="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white dark:bg-gray-900 border-2 border-primary"></div>
                <div class="flex items-center gap-3 mb-2">
                  <span class="text-primary font-bold">2023</span>
                  <UBadge color="warning" variant="subtle" size="xs">
                    <UIcon name="i-lucide-trophy" class="w-3 h-3 mr-1" />
                    Conquista
                  </UBadge>
                </div>
                <h3 class="font-bold text-gray-900 dark:text-white text-lg">AWS Certified Solutions Architect</h3>
                <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Certificação em arquitetura de soluções na nuvem AWS.
                </p>
              </div>

              <!-- Item 3 -->
              <div class="relative pl-6 md:pl-8">
                <div class="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white dark:bg-gray-900 border-2 border-primary"></div>
                <div class="flex items-center gap-3 mb-2">
                  <span class="text-primary font-bold">2022</span>
                  <UBadge color="primary" variant="subtle" size="xs">
                    <UIcon name="i-lucide-briefcase" class="w-3 h-3 mr-1" />
                    Trabalho
                  </UBadge>
                </div>
                <h3 class="font-bold text-gray-900 dark:text-white text-lg">Senior Developer @ TechCorp</h3>
                <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Desenvolvimento de APIs de alta performance e arquitetura de microserviços.
                </p>
              </div>
              
              <!-- Item 4 -->
              <div class="relative pl-6 md:pl-8">
                <div class="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white dark:bg-gray-900 border-2 border-primary"></div>
                <div class="flex items-center gap-3 mb-2">
                  <span class="text-primary font-bold">2020</span>
                  <UBadge color="primary" variant="subtle" size="xs">
                    <UIcon name="i-lucide-briefcase" class="w-3 h-3 mr-1" />
                    Trabalho
                  </UBadge>
                </div>
                <h3 class="font-bold text-gray-900 dark:text-white text-lg">Fullstack Developer @ AgênciaDigital</h3>
                <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Criação de aplicações web modernas com React e Node.js.
                </p>
              </div>

              <!-- Item 5 -->
              <div class="relative pl-6 md:pl-8">
                <div class="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white dark:bg-gray-900 border-2 border-primary"></div>
                <div class="flex items-center gap-3 mb-2">
                  <span class="text-primary font-bold">2018</span>
                  <UBadge color="success" variant="subtle" size="xs">
                    <UIcon name="i-lucide-graduation-cap" class="w-3 h-3 mr-1" />
                    Educação
                  </UBadge>
                </div>
                <h3 class="font-bold text-gray-900 dark:text-white text-lg">Bacharelado em Ciência da Computação</h3>
              </div>

            </div>
          </UCard>
        </div>

        <!-- Sidebar Info Content: Skills -->
        <div class="lg:col-span-1">
          <UCard>
            <div class="flex items-center gap-2 mb-6">
              <UIcon name="i-lucide-code-2" class="w-5 h-5 text-primary" />
              <h2 class="text-lg font-bold text-gray-900 dark:text-white">Habilidades</h2>
            </div>
            
            <div class="space-y-6">
              <!-- Frontend -->
              <div>
                <h3 class="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">Frontend</h3>
                <div class="flex flex-wrap gap-2">
                  <UBadge color="neutral" variant="soft">React</UBadge>
                  <UBadge color="neutral" variant="soft">TypeScript</UBadge>
                  <UBadge color="neutral" variant="soft">Next.js</UBadge>
                  <UBadge color="neutral" variant="soft">Tailwind CSS</UBadge>
                  <UBadge color="neutral" variant="soft">Vite</UBadge>
                </div>
              </div>

              <!-- Backend -->
              <div>
                <h3 class="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">Backend</h3>
                <div class="flex flex-wrap gap-2">
                  <UBadge color="neutral" variant="soft">Node.js</UBadge>
                  <UBadge color="neutral" variant="soft">Python</UBadge>
                  <UBadge color="neutral" variant="soft">Go</UBadge>
                  <UBadge color="neutral" variant="soft">PostgreSQL</UBadge>
                  <UBadge color="neutral" variant="soft">Redis</UBadge>
                </div>
              </div>

              <!-- DevOps -->
              <div>
                <h3 class="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">DevOps</h3>
                <div class="flex flex-wrap gap-2">
                  <UBadge color="neutral" variant="soft">Docker</UBadge>
                  <UBadge color="neutral" variant="soft">Kubernetes</UBadge>
                  <UBadge color="neutral" variant="soft">AWS</UBadge>
                  <UBadge color="neutral" variant="soft">CI/CD</UBadge>
                  <UBadge color="neutral" variant="soft">Terraform</UBadge>
                </div>
              </div>

              <!-- Tools -->
              <div>
                <h3 class="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">Ferramentas</h3>
                <div class="flex flex-wrap gap-2">
                  <UBadge color="neutral" variant="soft">Git</UBadge>
                  <UBadge color="neutral" variant="soft">VS Code</UBadge>
                  <UBadge color="neutral" variant="soft">Figma</UBadge>
                  <UBadge color="neutral" variant="soft">Postman</UBadge>
                  <UBadge color="neutral" variant="soft">Linear</UBadge>
                </div>
              </div>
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
