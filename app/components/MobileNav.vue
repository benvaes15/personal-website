<template>
  <nav aria-label="Mobile">
    <NuxtLink to="/about">About</NuxtLink>
    <NuxtLink
      to="/projects"
      :class="{ 'router-link-active': $route.path.startsWith('/projects') }"
      >Projects</NuxtLink
    >
    <NuxtLink to="/journal">Journal</NuxtLink>
    <NuxtLink to="/contact">Contact</NuxtLink>
  </nav>
</template>
<style scoped>
nav {
  position: fixed;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  width: 300px;
  padding: 6px;
  border-radius: 30px;
  background: var(--text);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  box-shadow: 0 0 0 1px rgb(255 255 255 / 0.15);
}
nav a {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 48px;
  border-radius: 24px;
  color: var(--bg);
  font-size: var(--size-small);
  font-weight: 500;
}
nav .router-link-active {
  background: var(--accent);
}

@media (min-width: 48rem) {
  nav {
    display: none;
  }
}
</style>
