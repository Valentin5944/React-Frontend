import { useState } from "react";
import type { AuthMode } from "../types/auth.ts";
import { LoginForm } from "./LoginForm.tsx";
import { RegisterForm } from "./RegisterForm.tsx";

export function AuthPanel() {
	const [mode, setMode] = useState<AuthMode>("login");

	return (
		<section className="auth-panel">
			<div className="auth-tabs">
				<button
					type="button"
					className={
						mode === "login"
							? "auth-tab auth-tab-active"
							: "auth-tab"
					}
					onClick={() => setMode("login")}
				>
					Вхід
				</button>
				<button
					type="button"
					className={
						mode === "register"
							? "auth-tab auth-tab-active"
							: "auth-tab"
					}
					onClick={() => setMode("register")}
				>
					Реєстрація
				</button>
			</div>
			{mode === "login" ? <LoginForm /> : <RegisterForm />}
		</section>
	);
}
