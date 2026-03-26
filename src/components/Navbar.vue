<template>
  <!-- Navigation bar med menun, loggan och andra viktiga komponenter. -->
<nav class="navbar">
  <div class="navbar-left">
    <img class="logo" src="/src/assets/nutrilogo.png" alt="">
    <h1>NutriChoice</h1>
  </div>

  <ul class="nav-links">
    <a href="#" class="nav-link" @click.prevent="$emit('toggleCal')">Track</a>
    <a href="#" class="nav-link" @click.prevent="$emit('toggleCompare')">Compare</a>

    <template v-if="user">
      <span class="nav-user">Hej, {{ user.email }}</span>
      <a href="#" class="nav-link" @click.prevent="$emit('logout')">Logga ut</a>
    </template>

    <template v-else>
      <a href="#" class="nav-link" @click.prevent="$emit('openAuth', 'login')">Logga in</a>
      <a href="#" class="nav-link" @click.prevent="$emit('openAuth', 'register')">Registrera</a>
    </template>
  </ul>
</nav>
</template>

<script>
export default {
  name: "Navbar",
  props: {
    user: {
      type: Object,
      default: null
    }
  }
}
</script>

<style scoped lang="scss">
@use "../sass/global.scss" as *;

.navbar {
  @include navbar;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.navbar-left {
  display: flex;
  align-items: center;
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
  gap: 25px;
  margin-right: 10%;
  font-weight: 500;
  font-size: 15px;
}

.nav-links a {
  color: white;
  text-decoration: none;
  background: none;
  border: none;

}

.nav-links a:hover {
  text-decoration: underline $secondary-color;
}

button {
  @include button;
  margin: auto 0;
  width: 10%;
}

.logo {
  @include logo;
  margin-right: auto;
}

@media (max-width: 700px) {


.navbar {
  position: relative;
  flex-direction: column;
  padding: 10px;
  text-align: center;
  width: 100%;
  margin-top: 0;
  border-radius: 0;
}

.navbar-left {
  flex-direction: column;
}

.navbar h1 {
  font-size: 16px;
  margin: 5px 0;
}

.logo {
  display: none;
}

.nav-links {
  flex-direction: column;
  gap: 10px;
  margin: 10px 0 0 0;
  width: 100%;
}

.nav-links a {
  width: 100%;
  padding: 8px;
  border-radius: 6px;
  background: rgba(255,255,255,0.08);
}

.nav-links a:hover {
  background: rgba(255,255,255,0.15);
  text-decoration: none;
}

.nav-user {
  font-size: 13px;
}

}


</style>
