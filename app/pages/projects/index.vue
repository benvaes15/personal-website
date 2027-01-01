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
  <section class="projects">
    <h1>Projects<span class="dot">.</span></h1>
    <p class="intro">
      Things I’ve built, for myself and for people I know. Some finished, some
      still in progress.
    </p>

    <div class="controls">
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
    </div>

    <ul v-if="visibleProjects.length" class="grid">
      <li v-for="project in visibleProjects" :key="project.path">
        <ProjectCard
            :title="project.title"
            :description="project.description"
            :image="project.image"
            :path="project.path"
            :tech="project.tech"
            :status="project.status"
        />
      </li>
    </ul>
    <p v-else>No projects found.</p>
  </section>
</template>

<style scoped>
.projects {
  padding: var(--space-top) var(--space-page) var(--space-section);
}

.dot {
  color: var(--accent);
}

.intro {
  max-width: 35rem;
  margin-top: var(--space-3);
  color: var(--text-soft);
  font-size: var(--size-lead);
}

.controls {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin: var(--space-5) 0;
}

.controls input,
.controls select {
  height: 3rem;
  padding: 0 1.25rem;
  border: 1px solid var(--text-muted);
  border-radius: 1.5rem;
  background: var(--bg);
  color: var(--text);
  font: inherit;
}

.controls select {
  padding-right: 3rem;
  appearance: none;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%23111111' stroke-width='1.5'%3E%3Cpath d='m1 1 5 5 5-5'/%3E%3C/svg%3E")
    no-repeat right 1.25rem center;
}

.controls input:focus-visible,
.controls select:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.grid {
  display: grid;
  gap: var(--space-5);
  list-style: none;
}

@media (min-width: 48rem) {
  .controls {
    flex-direction: row;
  }

  .controls input {
    width: 20rem;
  }

  .grid {
    grid-template-columns: repeat(2, 1fr);
    row-gap: 5rem;
  }
}
</style>
