

<template>

    <video ref="heroVideo" autoplay muted loop playsinline class="hero-video">
        <source src="/src/assets/stockvideo.mp4" type="video/mp4">
    </video>

    <!-- Navigation bar med menun, loggan och andra viktiga komponenter. -->
    <nav class="navbar">
        <img class="logo" src="/src/assets/nutrilogo.png" alt="" srcset="">
        <h1>NutriChoice</h1>
      <div class="nav-menu"></div>
      <!-- Menuer för att använda hemsidan. -->
      <ul class="nav-links">
        <a href="#" @click="toggleCal">Track</a>
        <a href="#" @click="toggleCompare">Compare</a>
        <a href="#">Login</a>
    </ul>
    </nav>

    <header class="hero">
      <div class="hero-content">
        <transition name="fade">
          <div v-show="showCalWindow" class="cal-window">
            <div class="calories"><p>Calories <br> 2000</p></div>
            <div class="fibre"><p>Fibres <br> 110</p></div>
            <div class="protein"><p>Protein <br>60</p></div>
            <div class="fats"><p>Fats <br> 25</p></div>
          </div>
        </transition>
      </div>
    </header>

    <main class="main-body">
      <section class="restaurang-card"></section>
      <!-- Sätter in Jämnförelse funktionen -->
      <CompareComponent />
    </main>

    <!-- <footer class="footer"></footer> -->
</template>

<script>
import CompareComponent from '../components/Compare.vue';

  export default {
    name: 'IndexView',
    components: {
      CompareComponent
    },
  data() {
    return {
      showCalWindow: false,
      }
    },

  methods: {
    toggleCal() {
      this.showCalWindow = !this.showCalWindow
    },
  },
  mounted() {
    this.$refs.heroVideo.playbackRate = 0.7;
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
  gap: 50px;   // controls spacing between li items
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

.hero{
  @include hero;
}

.hero-video {
  @include hero-video;
  filter: brightness(0.6) blur(6px);
  transform: scale(1.1);
  object-fit: cover;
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
  height: 45vh;
  width: 120vh;
  background-color: $default-color;
  border-radius: 10px;
  display: flex;
  justify-content: space-around;
  box-shadow: 0px 0px 5px 0px black;
}

.cal-window div {
  margin-top: 8%;
  border-radius: 100%;

}

.cal-window p {
  text-align: center;
  margin-top: 6em;
  color: black;
}

.calories {
  height: 8vh;
  width: 8vh;
  background-color:rgb(255, 0, 0, 0.10);
  box-shadow: 0px 0px 40px 0px #f42d2d55;
}

.fibre {
  height: 8vh;
  width: 8vh;
  background-color: rgb(0, 255, 0, 0.10);
  box-shadow: 0px 0px 40px 0px #4bf42d55;
}

.fats {
  height: 8vh;
  width: 8vh;
  background-color:rgb(255, 155, 0, 0.10);
  box-shadow: 0px 0px 40px 0px #f4b52d55;
}

.protein {
  height: 8vh;
  width: 8vh;
  background-color: rgb(0, 0, 255, 0.10);
  box-shadow: 0px 0px 40px 0px #2d37f455;
}

.calories .fibre .fats .protein {
  height: 8vh;
  width: 8vh;
}

.footer {
  @include footer;
  background-color: $secondary-color;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
