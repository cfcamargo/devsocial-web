<template>
  <UContainer class="py-8">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <!-- Left Sidebar: Profile -->
      <div class="lg:col-span-3">
        <ProfileSidebar />
      </div>

      <!-- Main Content -->
      <div class="lg:col-span-9">
        <slot />
      </div>
    </div>
  </UContainer>
</template>

<script setup lang="ts">
import ProfileSidebar from '~/components/ProfileSidebar.vue'
</script>
