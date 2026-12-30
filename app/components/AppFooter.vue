<script setup lang="ts">
const year = new Date().getFullYear();
</script>
<template>
  <footer>
    <div class="top">
      <div class="contact">
        <p>Say hi</p>
        <a href="mailto:bvaes@icloud.com">bvaes@icloud.com</a>
      </div>
      <div class="links">
        <NuxtLink to="https://github.com/benvaes15">GitHub</NuxtLink>
        <NuxtLink to="https://www.linkedin.com/in/ben-vaes-192821357/"
          >LinkedIn</NuxtLink
        >
        <span>&copy; {{ year }}</span>
      </div>
    </div>
    <p class="wordmark" aria-hidden="true">
      Ben Vaes<span class="logo-dot">.</span>
    </p>
  </footer>
</template>
<style scoped>
footer {
  border-top: 1px solid var(--border);
  padding: 6rem var(--space-page) 0;
  overflow: hidden;
}
.top {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.contact p {
  color: var(--text-muted);
}
.contact a {
  font-family: var(--font-title);
  font-weight: 500;
  font-size: var(--size-h3);
  border-bottom: 1px solid var(--accent);
}

.links {
  display: flex;
  gap: var(--space-4);
  color: var(--text-muted);
}
.logo-dot {
  color: var(--accent);
}

.wordmark {
  margin-top: var(--space-5);
  margin-bottom: -0.18em;
  font-family: var(--font-title);
  font-weight: 600;
  font-size: clamp(4rem, 0.76rem + 16.4vw, 15.5rem);
  line-height: 0.9;
  letter-spacing: -0.055em;
  white-space: nowrap;
}

@media (min-width: 48rem) {
  .top {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-end;
  }
}

@media (width < 48rem) {
  footer {
    --text-muted: #bdbdbd;
    --accent: var(--accent-on-dark);

    padding-bottom: 7rem;
    border-top: 0;
    background: var(--text);
    color: var(--bg);
  }
}
</style>
