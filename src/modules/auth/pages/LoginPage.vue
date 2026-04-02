<template>
  <q-page class="auth-page q-ma-none q-pa-none flex flex-center full-height">
    <q-card
      class="q-pa-lg shadow-2"
      style="width: min(400px, 90vw); max-height: calc(100vh - 2rem); overflow: auto"
    >
      <q-card-section class="text-center">
        <div class="text-h5 text-weight-bold text-primary q-mb-md">Login</div>
        <div class="text-grey-6 q-mb-lg">Enter your credentials to access your account</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit="onSubmit" class="q-gutter-y-xs">
          <q-input
            v-model="email"
            label="Email"
            dense
            type="email"
            filled
            lazy-rules
            :rules="[(val) => (val && val.length > 0) || 'Email is required']"
          />

          <q-input
            v-model="password"
            label="Password"
            dense
            type="password"
            filled
            lazy-rules
            :rules="[(val) => (val && val.length > 0) || 'Password is required']"
          />

          <q-btn
            label="Login"
            type="submit"
            color="primary"
            class="full-width"
            :loading="loading"
          />

          <div class="text-center text-grey-6 q-my-lg">or continue with</div>

          <q-btn
            label="Continue with Google"
            color="red-6"
            icon="fab fa-google"
            class="full-width"
            outline
            @click="loginWithGoogle"
          />
        </q-form>
      </q-card-section>

      <q-card-section class="text-center">
        <q-btn flat color="primary" label="Don't have an account? Register" @click="goToRegister" />
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useQuasar } from 'quasar';
import axios from 'axios';
import { login as loginApi } from '../services/authService';
import { setAuthSession } from '../composables/useAuth';

const router = useRouter();
const $q = useQuasar();
const email = ref('');
const password = ref('');
const loading = ref(false);

const onSubmit = async () => {
  if (!email.value || !password.value) {
    $q.notify({ type: 'negative', message: 'Email y password son obligatorios' });
    return;
  }

  loading.value = true;

  try {
    const response = await loginApi({ email: email.value, password: password.value });
    setAuthSession(response);

    $q.notify({ type: 'positive', message: `Bienvenido ${response.fullName}` });
    await router.push('/');
  } catch (error) {
    let message = 'Error al iniciar sesión';

    if (axios.isAxiosError(error)) {
      const errData = error.response?.data as
        | { message?: string; error?: string; statusCode?: number }
        | undefined;

      if (errData?.message) {
        message = errData.message;
      } else if (errData?.error) {
        message = errData.error;
      } else {
        message = error.response?.statusText || error.message;
      }

      if (errData?.statusCode) {
        message += ` (codigo ${errData.statusCode})`;
      }
    } else if (error instanceof Error) {
      message = error.message;
    }

    $q.notify({ type: 'negative', message });
  } finally {
    loading.value = false;
  }
};

const goToRegister = async () => {
  await router.push('/register');
};

const loginWithGoogle = () => {
  $q.notify({ type: 'info', message: 'Login con Google no implementado aún' });
};
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  max-height: 100vh;
  overflow: hidden;
}
</style>
