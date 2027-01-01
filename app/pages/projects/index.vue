<script setup lang="ts">
const { data: projects } = await useAsyncData("projects", () =>
    queryCollection("projects")
        .order("date", "DESC")
        .select("title", "description", "path", "tech", "status", "image", "date")
        .all(),
);

const search = ref("");
const sort = ref<"date" | "title">("date");

const visibleProjects = computed(() => {
  const term = search.value.trim().toLowerCase();

  return (projects.value ?? [])
      .filter((project) =>
          `${project.title} ${project.description} ${project.tech.join(" ")}`
              .toLowerCase()
              .includes(term),
      )
      .sort((a, b) =>
          sort.value === "title"
              ? a.title.localeCompare(b.title)
              : b.date.localeCompare(a.date),
      );
});
</script>

<template>
  <section>
    <h1>Projects</h1>

    <input
        v-model="search"
        type="search"
        aria-label="Search projects"
        placeholder="Search"
    />

    <select v-model="sort" aria-label="Sort projects">
      <option value="date">Newest first</option>
      <option value="title">A–Z</option>
    </select>

    <ul v-if="visibleProjects.length">
      <li v-for="project in visibleProjects" :key="project.path">
        <NuxtLink :to="project.path">{{ project.title }}</NuxtLink>
        <p>{{ project.description }}</p>
      </li>
    </ul>
    <p v-else>No projects found.</p>
  </section>
</template>