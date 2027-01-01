<script setup lang="ts">
const slug = useRoute().params.slug
const {data: project} = await useAsyncData(`projects-${slug}`, () => {
  return queryCollection('projects').path(`/projects/${slug}`).first()
})

if (!project.value) {
  throw createError({statusCode: 404, statusMessage: "Project not found"});
}

useSeoMeta({
  title:project.value.title,
  description:project.value.description,
})
</script>
<template>
  <article v-if="project">
    <h1>{{project.title}}</h1>
    <p>{{project.description}}</p>
    <ContentRenderer :value="project"/>
  </article>
</template>