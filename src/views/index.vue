<template>

  <!-- Navbar -->
  <Navbar
    :user="currentUser"
    @toggleCal="toggleCal"
    @toggleCompare="toggleCompare"
    @openAuth="openAuth"
    @logout="logout"
  />

  <!-- Hero content med video -->
  <header class="hero">
    <video ref="heroVideo" autoplay muted loop playsinline class="hero-video">
      <source src="/src/assets/stockvideo.mp4" type="video/mp4">
    </video>

    <div class="hero-content">
      <h1 class="hero-text">Välj smartare direkt.</h1>
      <p>Tänk om du på 10 sekunder kunde veta vilket snabbmatsval som faktiskt är bäst för dig – utan att läsa krångliga näringstabeller. Registera dig och börja räkna direkt.</p>
      <button @click="openAuth('register')">Kom igång</button>

    </div>
  </header>

  <!-- Main content -->
  <main class="main-body">
    <section class="restaurang-card">
      <Tracker ref="trackerSection" :showTracker="showTracker" :foods="selectedFoods"
/></section>
    <CompareComponent  ref="trackerSection" :showCompareWindow="showCompareWindow" @updateFoods="selectedFoods = $event"/>
  </main>

  <AuthModal
    :show="showAuthModal"
    :mode="authMode"
    @close="showAuthModal = false"
    @login="onLogin"
    @register="onRegister"
    @switch-mode="switchAuthMode"
  />

  <footer class="footer">
  <div class="footer-content">

    <div class="footer-section">
      <h3>NutriChoice</h3>
      <p>Jämför, räkna och sätt dina mål. Välj smartare direkt.</p>
    </div>

    <div class="footer-section">
      <h4>Funktioner</h4>
      <a href="#">Jämför måltider</a>
      <a href="#">Track mål</a>
      <a href="#">Register</a>
    </div>

    <div class="footer-section">
      <h4>Företag</h4>
      <a href="#">Om oss</a>
      <a href="#">Kontakt</a>
      <a href="#">Säkerhet</a>
    </div>

  </div>

  <div class="footer-bottom">
    © 2026 Grupprojekt
  </div>
</footer>
</template>

<script>
import CompareComponent from '../components/Compare.vue';
import Navbar from '../components/Navbar.vue';
import Tracker from '../components/Tracker.vue'
import AuthModal from '../components/AuthModal.vue';
import { getCurrentUser, logoutUser } from '../services/functions';

export default {
  name: 'IndexView',
  components: {
    CompareComponent,
    Navbar,
    Tracker,
    AuthModal
  },
  data() {
    return {
      showTracker: false,
      showCompareWindow: false,
      showAuthModal: false,
      authMode: 'login',
      currentUser: null,
      selectedFoods: [],
    }
  },
  methods: {
    toggleCal() {
      this.showTracker = true

      this.$nextTick(() => {
        this.$refs.trackerSection.$el.scrollIntoView({
          behavior: "smooth",
          block: "start"
        })
      })
    },
    toggleCompare() {
      this.showCompareWindow = !this.showCompareWindow

      this.$nextTick(() => {
        this.$refs.trackerSection.$el.scrollIntoView({
          behavior: "smooth",
          block: "start"
        })
      })
    },
    openAuth(mode = 'login') {
      this.authMode = mode;
      this.showAuthModal = true;
    },
    onLogin({ email }) {
      this.currentUser = { email };
    },
    onRegister({ email }) {
      this.currentUser = { email };
    },
    switchAuthMode(mode) {
      this.authMode = mode;
      this.showAuthModal = true;
    },
    logout() {
      logoutUser();
      this.currentUser = null;
    }
  },
  mounted() {
    this.$refs.heroVideo.playbackRate = 0.8;
    this.currentUser = getCurrentUser();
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
  @include hero-video;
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
  margin-top: 10%;
}

.hero-text {
  font-family: 'Playfair Display', serif;
  font-size: 80px;
  font-weight: 500;
  text-shadow: 0 4px 20px rgba(0,0,0,0.8);
  margin-bottom: 20px;
}

.hero-content p {
   text-shadow: 0 2px 5px rgba(0,0,0,0.8);
   max-width: 45%;
   font-weight: 350;
}

.hero-content button {
 @include button;
 color: white;
 text-shadow: 0 2px 5px rgba(0,0,0,0.8);
 width: 10%;
}

.hero-content button:hover {
 @include button;
 background-color: $secondary-color;
 text-shadow: 0 2px 5px rgba(0,0,0,0.8);
 width: 10%;
}

.main-body {
  padding: 60px 20px 20px;
  height: 125vh;
  background-color: $default-color;
}

.footer {
  height: 35vh;
  background: #1a1a1a;
  color: white;
  padding: 40px 60px 20px 60px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  max-width: 1200px;
  width: 100%;
  margin: auto;
}

.footer-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.footer-section h3 {
  margin: 0;
  font-size: 22px;
  color: $secondary-color;
}

.footer-section h4 {
  margin-bottom: 10px;
  font-size: 16px;
  color: #ddd;
}

.footer-section a {
  text-decoration: none;
  color: #aaa;
  font-size: 14px;
  transition: 0.2s;
}

.footer-section a:hover {
  color: darkorange;
}

.footer-section p {
  color: #999;
  max-width: 250px;
  font-size: 14px;
}

.footer-bottom {
  text-align: center;
  color: #777;
  font-size: 13px;
  border-top: 1px solid $primary-color;
  padding-top: 15px;
}

/* Mobile 375px */
@media (max-width: 600px){

.hero{
  height: 70vh;
}

.hero-text{
  font-size: 34px;
}

.hero-content{
  margin-top: 0;
  padding: 20px;
}

.hero-content p{
  max-width: 90%;
  font-size: 14px;
}

.hero-content button{
  width: 60%;
  padding: 10px;
}

/* main section */
.main-body{
  height: auto;
  padding: 30px 10px;
}

/* footer */
.footer{
  height: auto; /* allow stacking */
  padding: 25px 20px;
}

.footer-content{
  flex-direction: column;
  gap: 25px;
  text-align: center;
}

.footer-section{
  align-items: center;
}

.footer-section p{
  max-width: 90%;
}

.footer-bottom{
  margin-top: 15px;
}

}

</style>
