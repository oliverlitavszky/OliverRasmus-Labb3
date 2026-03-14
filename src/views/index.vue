<template>

  <!-- Navbar -->
  <Navbar @toggleCal="toggleCal" @toggleCompare="toggleCompare"/>

  <!-- Hero content med video -->
  <header class="hero">
    <video ref="heroVideo" autoplay muted loop playsinline class="hero-video">
      <source src="/src/assets/stockvideo.mp4" type="video/mp4">
    </video>

    <div class="hero-content">
      <h1 class="hero-text">Välj smartare direkt.</h1>
      <p>Tänk om du på 10 sekunder kunde veta vilket snabbmatsval som faktiskt är bäst för dig – utan att läsa krångliga näringstabeller.</p>
      <br>
      Registera dig och börja räkna direkt
      <button>Registrera</button>
      <Tracker :showTracker="showTracker"/>
    </div>
  </header>

  <!-- Main content -->
  <main class="main-body">
    <section class="restaurang-card"></section>
    <CompareComponent :showCompareWindow="showCompareWindow"/>
  </main>

</template>

<script>
import CompareComponent from '../components/Compare.vue';
import Navbar from '../components/Navbar.vue';
import Tracker from '../components/Tracker.vue'

export default {
  name: 'IndexView',
  components: {
    CompareComponent,
    Navbar,
    Tracker
  },
  data() {
    return {
      showTracker: false,
      showCompareWindow: false
    }
  },
  methods: {
    toggleCal() {
      this.showTracker = !this.showTracker
    },
    toggleCompare() {
      this.showCompareWindow = !this.showCompareWindow
    }
  },
  mounted() {
    this.$refs.heroVideo.playbackRate = 0.7;
  }
};
</script>

<style lang="scss" scoped>
@use "../sass/global.scss" as *;

html, body {
  height: 100%;
  margin: 0;
  background-color: $primary-color;
  font-family: Arial, Helvetica, sans-serif;
}

.hero {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

.hero-video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.5) blur(10px);
  transform: scale(1.1);
  z-index: 0;
}

.hero-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
  color: white;
}

.hero-content {
  margin-top: 5%;
}

.hero-text {
  font-size: 52px;
  font-weight: bold;
  text-shadow: 0 4px 20px rgba(0,0,0,0.8);
  margin-bottom: 20px;
}

.hero-content p {
   text-shadow: 0 2px 5px rgba(0,0,0,0.8);
}

.hero-content button {
 @include button;
 color: white;
 text-shadow: 0 2px 5px rgba(0,0,0,0.8);
 width: 10%;
}

.main-body {
  padding: 60px 20px 20px;
}

/* --- Transitions --- */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

</style>
