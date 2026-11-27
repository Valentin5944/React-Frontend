import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRegisterMutation } from "../api/baseApi.ts";
import type { AuthFormData } from "../types/auth.ts";

export function RegisterForm() {
	const {
		register,
		handleSubmit,
		reset,
		setError,
		clearErrors,
		formState: { errors, isSubmitting },
	} = useForm<AuthFormData>({ mode: "onChange" });

	const [registerUser] = useRegisterMutation();
	const [isRegistered, setIsRegistered] = useState(false);

	const onSubmit = async (formData: AuthFormData) => {
		clearErrors("root");
		setIsRegistered(false);

		try {
			await registerUser(formData).unwrap();
			reset();
			setIsRegistered(true);
		} catch (error: any) {
			if (error?.status === 409) {
				setError("root", {
					type: "server",
					message: "Цей email уже зайнятий",
				});
			} else if (error?.status === 422) {
				setError("root", {
					type: "server",
					message: "Перевірте правильність email і пароля",
				});
			} else if (error?.status === "FETCH_ERROR") {
				setError("root", {
					type: "server",
					message: "Сервер недоступний",
				});
			} else {
				setError("root", {
					type: "server",
					message: "Сталася помилка.Спробуйте ще раз",
				});
			}
		}
	};

	return (
		<form
			className="auth-form"
			onSubmit={handleSubmit(onSubmit)}
			noValidate
		>
			<h2 className="auth-title">Реєстрація</h2>

			<label className="auth-field">
				<span>Email</span>
				<input
					type="email"
					placeholder="you@example.com"
					{...register("email", {
						required: "Введіть email",
						pattern: {
							value: /^\S+@\S+\.\S+$/,
							message: "Некоректний email",
						},
					})}
				/>
				{errors.email && (
					<span className="form-error">{errors.email.message}</span>
				)}
			</label>

			<label className="auth-field">
				<span>Пароль</span>
				<input
					type="password"
					placeholder="Мінімум 6 символів"
					{...register("password", {
						required: "Введіть пароль",
						minLength: {
							value: 6,
							message: "Пароль мінімум 6 символів",
						},
					})}
				/>
				{errors.password && (
					<span className="form-error">
						{errors.password.message}
					</span>
				)}
			</label>

			{errors.root && (
				<span className="form-error form-error-root">
					{errors.root.message}
				</span>
			)}
			{isRegistered && (
				<span className="form-success">
					Реєстрація успішна! Тепер увійдіть.
				</span>
			)}

			<button
				className="auth-button"
				type="submit"
				disabled={isSubmitting}
			>
				{isSubmitting ? "Зачекайте" : "Зареєструватися"}
			</button>
		</form>
	);
}
