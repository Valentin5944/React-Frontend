import { useForm } from "react-hook-form";
import { useLoginMutation } from "../api/baseApi.ts";
import type { AuthFormData } from "../types/auth.ts";

export function LoginForm() {
	const {
		register,
		handleSubmit,
		setError,
		clearErrors,
		formState: { errors, isSubmitting },
	} = useForm<AuthFormData>({ mode: "onChange" });

	const [loginUser] = useLoginMutation();

	const onSubmit = async (formData: AuthFormData) => {
		clearErrors("root");

		try {
			await loginUser(formData).unwrap();
		} catch (error: any) {
			if (error?.status === 401) {
				setError("root", {
					type: "server",
					message: "Невірний email або пароль",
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
					message: "Сталася помилка.Спробуйте ще раз пізніше",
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
			<h2 className="auth-title">Вхід</h2>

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

			<button
				className="auth-button"
				type="submit"
				disabled={isSubmitting}
			>
				{isSubmitting ? "Зачекайте" : "Увійти"}
			</button>
		</form>
	);
}
