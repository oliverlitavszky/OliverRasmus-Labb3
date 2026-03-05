<template>
  <main class="main-body">

    <!-- Navigation bar med menun, loggan och andra viktiga komponenter. -->
    <header class="navbar">
      <div class="logo"></div>
      <div class="nav-menu"></div>
    </header>

    <section class="hero">
      <div class="nutri-tracker">
        <p>This is a test that I am writing to see if mixin works.</p>
      </div>
    </section>

    <section class="restaurang-card"></section>

    <footer class="footer"></footer>
  </main>
</template>

<source

></source>

<style lang="scss" scoped>
@use "../sass/global.scss" as *;
.nutri-tracker p {
  @include p-text;
}
</style>
