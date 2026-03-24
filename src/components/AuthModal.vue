<template>
  <div v-if="show" class="auth-overlay" @click.self="close">
    <div class="auth-box">
      <button class="close" @click="close">×</button>

      <h2>{{ mode === 'register' ? 'Skapa konto' : 'Logga in' }}</h2>

      <form @submit.prevent="onSubmit">
        <div class="field">
          <label for="email">E‑post</label>
          <input id="email" v-model="email" type="email" required />
        </div>

        <div class="field">
          <label for="password">Lösenord</label>
          <input id="password" v-model="password" type="password" required />
        </div>

        <div v-if="mode === 'register'" class="field">
          <label for="confirmPassword">Bekräfta lösenord</label>
          <input
            id="confirmPassword"
            v-model="confirmPassword"
            type="password"
            required
          />
        </div>

        <p v-if="error" class="error">{{ error }}</p>

        <button class="primary" type="submit">
          {{ mode === 'register' ? 'Registrera' : 'Logga in' }}
        </button>
      </form>

      <p class="toggle">
        {{ mode === 'register'
          ? 'Har du redan ett konto? '
          : 'Inget konto än? ' }}
        <a href="#" @click.prevent="toggleMode">
          {{ mode === 'register' ? 'Logga in' : 'Skapa konto' }}
        </a>
      </p>
    </div>
  </div>
</template>

<script>
import { registerUser, loginUser } from '../services/functions';

export default {
  name: 'AuthModal',
  props: {
    show: { type: Boolean, default: false },
    mode: { type: String, default: 'login' }
  },
  emits: ['close', 'login', 'register'],
  data() {
    return {
      email: '',
      password: '',
      confirmPassword: '',
      error: ''
    };
  },
  watch: {
    show(newVal) {
      if (newVal) {
        this.reset();
      }
    },
    mode() {
      this.error = '';
    }
  },
  methods: {
    reset() {
      this.email = '';
      this.password = '';
      this.confirmPassword = '';
      this.error = '';
    },
    close() {
      this.$emit('close');
    },
    toggleMode() {
      const nextMode = this.mode === 'register' ? 'login' : 'register';
      this.$emit('close');
      this.$nextTick(() => {
        this.$emit('switch-mode', nextMode);
      });
    },
    onSubmit() {
      this.error = '';

      const email = this.email.trim();
      const password = this.password;
      if (!email) {
        this.error = 'Ange en giltig e‑postadress.';
        return;
      }

      if (this.mode === 'register') {
        if (password.length < 8) {
          this.error = 'Lösenordet måste vara minst 8 tecken.';
          return;
        }
        if (password !== this.confirmPassword) {
          this.error = 'Lösenorden matchar inte.';
          return;
        }

        const { success, message } = registerUser(email, password);
        if (!success) {
          this.error = message;
          return;
        }

        this.$emit('register', { email });
        this.close();
        return;
      }

      const { success, message } = loginUser(email, password);
      if (!success) {
        this.error = message;
        return;
      }

      this.$emit('login', { email });
      this.close();
    }
  }
};
</script>

<style scoped>
.auth-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 20;
}

.auth-box {
  width: min(420px, 90vw);
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  position: relative;
}

.close {
  position: absolute;
  top: 12px;
  right: 12px;
  border: none;
  background: transparent;
  font-size: 22px;
  cursor: pointer;
}

h2 {
  margin-top: 0;
  margin-bottom: 16px;
  text-align: center;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 14px;
}

.field label {
  font-weight: 600;
  font-size: 14px;
}

.field input {
  padding: 10px 12px;
  border: 1px solid #ccd0d5;
  border-radius: 6px;
  font-size: 14px;
}

button.primary {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: none;
  background: #0077cc;
  color: white;
  font-weight: 600;
  cursor: pointer;
  margin-top: 8px;
}

button.primary:hover {
  background: #005fa4;
}

.error {
  color: #b00020;
  font-weight: 600;
  margin: 8px 0;
}

.toggle {
  margin-top: 12px;
  text-align: center;
  font-size: 14px;
}

.toggle a {
  color: #0077cc;
  text-decoration: none;
  font-weight: 600;
}

.toggle a:hover {
  text-decoration: underline;
}
</style>
