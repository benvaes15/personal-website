<script setup lang="ts">
const {data: projects} = await useAsyncData("projects", () => queryCollection("projects").order("order", "ASC").all(),)
</script>
<template>
  <section>
    <h1>Projects</h1>
    <ul>
      <li v-for="project in projects" :key="project.path">
        <NuxtLink :to="project.path">{{ project.title }}</NuxtLink>
        <p>{{ project.description }}</p>
      </li>
    </ul>
  </section>
</template>