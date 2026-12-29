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
