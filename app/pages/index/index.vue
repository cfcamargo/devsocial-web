<template>
  <ProfileLayout>
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <!-- Main Content: Feed -->
      <div class="lg:col-span-8">
        <HomeFeed />
      </div>

      <!-- Right Sidebar: Projects -->
      <div class="lg:col-span-4">
        <HomeProjects />
      </div>
    </div>
  </ProfileLayout>
</template>


<script setup lang="ts">
import HomeFeed from './components/HomeFeed.vue'
import HomeProjects from './components/HomeProjects.vue'
</script>
