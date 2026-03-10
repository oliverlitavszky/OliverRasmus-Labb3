<template>

    <!-- Navigation bar med menun, loggan och andra viktiga komponenter. -->
    <nav class="navbar">
        <img class="logo" src="/src/assets/nutrilogo.png" alt="" srcset="">
        <h1 class="nutri">Nutri</h1>
        <h1 class="choice">Choice</h1>
      <div class="nav-menu"></div>
    </nav>

    <header class="hero">
      <div class="nutri-tracker">
        <p>This is a test that I am writing to see if mixin works.</p>
      </div>
    </header>

    <main class="main-body">
      <section class="restaurang-card"></section>
      <!-- Sätter in Jämnförelse funktionen -->
      <CompareComponent />
    </main>

    <footer class="footer"></footer>
</template>

<script>
import CompareComponent from '../components/Compare.vue';

export default {
  name: 'IndexView',
  components: {
    CompareComponent
  }
};
</script>


<style lang="scss" scoped>
//Använder sass filen för att importera alla variabler för css.
@use "../sass/global.scss" as *;

html{
  height: 100%;
  background-color: $primary-color;

}

body {
  background-color: $primary-color;
}

.nutri-tracker p {
  @include p-text;

}

.navbar{
  min-height: 50px;
  max-width: 60%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  background-color: $default-color;
  border-radius: 32px;

}

.navbar h1 {
  font-family:Montserrat;
  position: relative;
  text-decoration: underline $primary-color;
  text-shadow: 1px 1px 0 black;
  font-size: 42px;

}


.logo {
  height: 64px;
  width: 74px;
  margin-left: 0;
}

.nutri {
  color: $secondary-color;
}

.choice {
  color: $primary-color;
}

.hero{
  height: 100px;
  width: 100%;
}

.footer {
  @include footer;
  background-color: $secondary-color;
}
</style>
