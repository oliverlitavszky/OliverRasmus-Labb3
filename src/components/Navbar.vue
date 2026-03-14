<template>
  <!-- Navigation bar med menun, loggan och andra viktiga komponenter. -->
<nav class="navbar">
  <img class="logo" src="/src/assets/nutrilogo.png" alt="">
  <h1>NutriChoice</h1>

  <div class="nav-menu"></div>

  <ul class="nav-links">
    <a href="#" class="nav-link" @click="$emit('toggleCal')">Track</a>
    <a href="#" class="nav-link" @click="$emit('toggleCompare')">Compare</a>
    <a href="#" class="nav-link">Login</a>
  </ul>
</nav>
</template>

<script>
export default {
  name: "Navbar"
}
</script>

<style scoped lang="scss">
@use "../sass/global.scss" as *;

.navbar{
  @include navbar;
  display: flex;
  margin-left: 20%;
}

.navbar h1 {
  position: relative;
  text-decoration: underline $primary-color;
  text-shadow: 1px 1px 0 black;
  font-size: 32px;
  color: white;
}

.navbar h1:hover {
  text-decoration: underline $secondary-color;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 50px;
  margin: auto;
  padding: 0;
}

.nav-links a {
  color: white;
  text-decoration: none;
  background: none;
  border: none;
}

.nav-links a:hover {
  text-decoration: underline white;
}


.logo {
  @include logo;
}

.navbar .logo {
  margin-left: 0%;
}
</style>
