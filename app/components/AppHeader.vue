<template>
  <header>
    <NuxtLink to="/" class="logo">
      Ben Vaes<span class="logo-dot">.</span></NuxtLink
    >
    <nav aria-label="Main">
      <NuxtLink to="/about">About</NuxtLink>
      <NuxtLink
        to="/projects"
        :class="{ 'router-link-active': $route.path.startsWith('/projects') }"
        >Projects</NuxtLink
      >
      <NuxtLink to="/journal">Journal</NuxtLink>
      <NuxtLink to="/contact">Contact</NuxtLink>
    </nav>
  </header>
</template>
<style scoped>
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-4) var(--space-page);
}
nav {
  display: none;
}
nav a {
  color: var(--text-soft);
}
nav a:hover {
  color: var(--accent);
}
nav .router-link-active {
  color: var(--accent);
  border-bottom: 1px solid var(--accent);
}
.logo {
  font-family: var(--font-title);
  font-weight: 600;
  font-size: 1.2rem;
  letter-spacing: -0.01em;
}
.logo-dot {
  color: var(--accent);
}

@media (min-width: 48rem) {
  nav {
    display: flex;
    gap: 2.5rem;
  }
}
</style>
