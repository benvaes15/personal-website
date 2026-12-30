<template>
  <section class="hero">
    <h1>I build things<span class="dot">.</span></h1>
    <p>Developer in Belgium. Building, learning and writing it down.</p>
    <NuxtLink to="/projects" class="button">See my work</NuxtLink>
  </section>
</template>
<style scoped>
.hero {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-4);
  padding: var(--space-section) var(--space-page);
}

h1 {
  font-size: var(--size-hero);
  line-height: 1;
}

.dot {
  color: var(--accent);
}

p {
  max-width: 32rem;
  color: var(--text-soft);
  font-size: var(--size-lead);
}

.button {
  padding: 1rem 2rem;
  border-radius: 2rem;
  background: var(--accent);
  color: var(--bg);
  font-weight: 500;
}

.button:hover {
  background: var(--accent-dark);
}

@media (min-width: 48rem) {
  .hero {
    align-items: center;
    text-align: center;
  }
}
</style>
