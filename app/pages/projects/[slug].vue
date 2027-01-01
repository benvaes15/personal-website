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

const started = new Date(project.value.date).toLocaleDateString("en-GB", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
</script>

<template>
  <article v-if="project" class="project">
    <NuxtLink to="/projects" class="back">← All projects</NuxtLink>

    <h1>{{ project.title }}<span class="dot">.</span></h1>
    <p class="intro">{{ project.description }}</p>

    <dl class="facts">
      <div>
        <dt>Status</dt>
        <dd>{{ project.status }}</dd>
      </div>
      <div>
        <dt>Stack</dt>
        <dd>{{ project.tech.join(", ") }}</dd>
      </div>
      <div>
        <dt>Started</dt>
        <dd>{{ started }}</dd>
      </div>
    </dl>

    <NuxtImg
      v-if="project.image"
      :src="project.image"
      alt=""
      width="1600"
      height="1000"
      sizes="100vw"
      class="image"
    />

    <ContentRenderer :value="project" class="content" />
  </article>
</template>

<style scoped>
.project {
  padding: var(--space-top) var(--space-page) var(--space-section);
}

.back {
  display: inline-block;
  margin-bottom: var(--space-4);
  color: var(--text-muted);
}

.back:hover {
  color: var(--accent);
}

.dot {
  color: var(--accent);
}

.intro {
  max-width: 45rem;
  margin-top: var(--space-3);
  color: var(--text-soft);
  font-size: var(--size-lead);
}

.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  gap: var(--space-3);
  margin: var(--space-5) 0;
  padding-top: var(--space-3);
  border-top: 1px solid var(--text);
}

.facts dt {
  color: var(--text-muted);
  font-size: var(--size-small);
}

.image {
  display: block;
  width: 100%;
  height: auto;
  margin-bottom: var(--space-5);
}

/* Markdown content */
.content {
  max-width: 45rem;
  font-size: var(--size-lead);
  line-height: 1.65;
}

.content :deep(> * + *) {
  margin-top: var(--space-3);
}

.content :deep(> * + h2) {
  margin-top: var(--space-5);
}

.content :deep(li) {
  margin: var(--space-1) 0 0 var(--space-3);
}

.content :deep(p a),
.content :deep(li a) {
  border-bottom: 1px solid var(--accent);
}

.content :deep(img) {
  display: block;
  max-width: 100%;
  height: auto;
}

.content :deep(pre) {
  padding: var(--space-3);
  overflow-x: auto;
  background: var(--surface);
  font-size: var(--size-small);
}
</style>
