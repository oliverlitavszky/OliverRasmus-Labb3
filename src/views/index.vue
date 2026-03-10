<template>

    <video autoplay muted loop playsinline class="hero-video">
        <source src="/src/assets/stockvideo.mp4" type="video/mp4">
    </video>

    <!-- Navigation bar med menun, loggan och andra viktiga komponenter. -->
    <nav class="navbar">
        <img class="logo" src="/src/assets/nutrilogo.png" alt="" srcset="">
        <h1 class="nutri">Nutri</h1>
        <h1 class="choice">Choice</h1>
      <div class="nav-menu"></div>
      <!-- Menuer för att använda hemsidan. -->
      <ul class="nav-links">
        <li>Compare</li>
        <li>Calculator</li>
        <li>Login</li>
    </ul>
    </nav>

    <header class="hero">
      <div class="hero-content">
        <!-- <h1>Välj smarte direkt.</h1>
        <p>Personalized nutrition and healthy recipes.</p>
        <button>Get Started</button> -->
        <div class="cal-window">
          <div class="calories"></div>
          <div class="fibre"></div>
          <div class="protein"></div>
          <div class="fats"></div>
        </div>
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
  @include navbar;

}

.navbar h1 {
  font-family: 'Inter', sans-serif;
  position: relative;
  text-decoration: underline white;
  text-shadow: 1px 1px 0 black;
  font-size: 42px;
  color: $primary-text-color;
}

.navbar ul {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  @include logo;
}

.navbar .logo {
  margin-left: 15%;
}

.hero{
  @include hero;
}

.hero-video {
  @include hero-video;
}

.hero-content {
  @include hero;
}

// .hero-content button {
//   @include button;
// }

// .hero-content button:hover {
//   @include button;
//   background: $primary-color-hover;

// }

.cal-window {
  height: 60vh;
  width: 120vh;
  background-color: $default-color;
  margin-bottom: 25%;
  border-radius: 2%;
  display: flex;
  justify-content: space-around;
}

.cal-window div {
  margin-top: 5%;
  border-radius: 100%;

}

.calories {
  height: 15vh;
  width: 15vh;
  background-color: #f42d2d6a;
  box-shadow: 0px 0px 25px 0px #f42d2d;
}

.fibre {
  height: 15vh;
  width: 15vh;
  background-color: #4bf42d62;
  box-shadow: 0px 0px 25px 0px #4bf42d;
}

.fats {
  height: 15vh;
  width: 15vh;
  background-color: #f4b52d6b;
  box-shadow: 0px 0px 25px 0px #f4b52d;
}

.protein {
  height: 15vh;
  width: 15vh;
  background-color: #2d37f46c;
  box-shadow: 0px 0px 25px 0px #2d37f4;
}

.footer {
  @include footer;
  background-color: $secondary-color;
}
</style>
