import { useRouter } from 'vue-router';
import { useQuasar } from 'quasar';
import axios from 'axios';
import { login as loginApi, register as registerApi } from '../services/authService';
import { setAuthSession } from '../../../tools/utils/TokenUtil';

export const useAuth = () => {
  const router = useRouter();
  const $q = useQuasar();

  const login = async (email: string, password: string) => {
    if (!email || !password) {
      $q.notify({ type: 'negative', message: 'Email y password son obligatorios' });
      return;
    }
    try {
      const response = await loginApi({ email, password });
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
      throw error; // Re-throw para que el componente pueda manejar si quiere
    }
  };

  const register = async (email: string, password: string) => {
    if (!email || !password) {
      $q.notify({ type: 'negative', message: 'Email y password son obligatorios' });
      return;
    }

    try {
      const response = await registerApi({ email, password });

      if (response.isCreated) {
        $q.notify({
          type: 'positive',
          message: 'Cuenta creada correctamente. Por favor inicie sesión.',
        });
        await router.push('/login');
        return;
      }

      $q.notify({ type: 'negative', message: 'No se pudo crear la cuenta' });
    } catch (error) {
      let message = 'Error al registrar la cuenta';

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
      throw error;
    }
  };

  return {
    login,
    register,
  };
};
