<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>

<style>
:root {
  --color-bg: #f4f2ee;
  --color-surface: #ffffff;
  --color-ink: #14120f;
  --color-ink-soft: #6b665c;
  --color-line: #d8d3c8;
  --color-accent: #d6491f;
  --color-accent-ink: #ffffff;

  --font-sans: -apple-system, 'Segoe UI', 'Noto Sans Thai', system-ui, sans-serif;
  --font-mono: ui-monospace, 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;

  --container: 1160px;
}

* {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  background: var(--color-bg);
  color: var(--color-ink);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
}

a {
  color: inherit;
}

button {
  font-family: inherit;
}
</style>
