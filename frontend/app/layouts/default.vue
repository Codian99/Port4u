<template>
  <div>
    <a class="skip" href="#main">Skip to content</a>
    <AppNavbar />
    <main id="main" tabindex="-1"><slot /></main>
    <AppFooter />
  </div>
</template>
