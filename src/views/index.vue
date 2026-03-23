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
      <button>Registrera dig</button>

    </div>
  </header>

  <!-- Main content -->
  <main class="main-body">
    <section class="restaurang-card">
      <Tracker ref="trackerSection" :showTracker="showTracker" :foods="selectedFoods"
/></section>
    <CompareComponent :showCompareWindow="showCompareWindow" @updateFoods="selectedFoods = $event"/>
  </main>

  <AuthModal
    :show="showAuthModal"
    :mode="authMode"
    @close="showAuthModal = false"
    @login="onLogin"
    @register="onRegister"
    @switch-mode="switchAuthMode"
  />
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
  height: 100vh;
  background-color: $default-color;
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
