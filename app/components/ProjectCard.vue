<script setup lang="ts">
defineProps<{
  title: string;
  description: string;
  image?: string;
  path: string;
  tech: string[];
  status: string;
}>();
</script>
<template>
  <NuxtLink :to="path" class="card">
    <NuxtImg
        v-if="image"
        :src="image"
        alt=""
        width="1600"
        height="1000"
        sizes="100vw md:50vw"
        loading="lazy"
        class="image"
    />
    <div v-else class="image"></div>
    <h2>{{ title }}</h2>
    <p>{{ description }}</p>
    <p class="meta">{{ tech.join(" · ") }} · {{ status }}</p>
  </NuxtLink>
</template>
<style scoped>
.card {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.image {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  margin-bottom: var(--space-1);
  background: var(--surface);
}

h2 {
  font-size: var(--size-h3);
}

p {
  color: var(--text-soft);
}

.meta {
  color: var(--text-muted);
  font-size: var(--size-small);
}
</style>