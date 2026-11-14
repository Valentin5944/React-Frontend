import { useForm } from 'react-hook-form';
import { useLoginMutation, useRegisterMutation } from '../api/baseApi.ts';
import type { AuthFormData, AuthMode } from '../types/auth.ts';

function getErrorMessage(error: any): string {
  if (error?.data?.error) {
    return error.data.error;
  }
  if (error?.status === 'FETCH_ERROR') {
    return 'Сервер недоступний';
  }
  return 'Сталася помилка.Спробуйте ще раз';
}

export function AuthForm({ mode }: { mode: AuthMode }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AuthFormData>();

  const [registerUser, registerState] = useRegisterMutation();
  const [loginUser, loginState] = useLoginMutation();

  const isLogin = mode === 'login';
  const isLoading = isLogin ? loginState.isLoading : registerState.isLoading;

  const onSubmit = async (formData: AuthFormData) => {
    const result = isLogin
      ? await loginUser(formData)
      : await registerUser(formData);

    if (result.data) {
      alert(isLogin ? 'Вхід успішний' : 'Реєстрація успішна');
      reset();
    } else {
      alert(getErrorMessage(result.error));
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className="auth-title">{isLogin ? 'Вхід' : 'Реєстрація'}</h2>

      <label className="auth-field">
        <span>Email</span>
        <input
          type="email"
          placeholder="you@example.com"
          {...register('email', {
            required: 'Введіть email',
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: 'Некоректний email',
            },
          })}
        />
        {errors.email && <span className="form-error">{errors.email.message}</span>}
      </label>

      <label className="auth-field">
        <span>Пароль</span>
        <input
          type="password"
          placeholder="Мінімум 6 символів"
          {...register('password', {
            required: 'Введіть пароль',
            minLength: {
              value: 6,
              message: 'Пароль мінімум 6 символів',
            },
          })}
        />
        {errors.password && <span className="form-error">{errors.password.message}</span>}
      </label>

      <button className="auth-button" type="submit" disabled={isLoading}>
        {isLoading ? 'Зачекайте' : isLogin ? 'Увійти' : 'Зареєструватися'}
      </button>
    </form>
  );
}