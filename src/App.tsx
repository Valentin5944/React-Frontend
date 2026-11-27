import { Header } from "./components/Header.tsx";
import { PostList } from "./components/PostList.tsx";
import "./App.css";
import { useGetMeQuery, useGetPostsQuery } from "./api/baseApi.ts";
import { AuthPanel } from "./components/AuthPanel.tsx";
import type { ReactNode } from "react";

function App() {
	const { data: posts, isLoading, isError } = useGetPostsQuery();
	const {
		data: me,
		isLoading: isMeLoading,
		isError: isMeError,
	} = useGetMeQuery();

	const user = isMeError ? undefined : me;

	let content: ReactNode;

	if (isLoading) {
		content = (
			<main className="post-list-container">
				<p className="status-message">Завантаження</p>
			</main>
		);
	} else if (isError) {
		content = (
			<main className="post-list-container">
				<p className="status-message status-error">
					Не вдалося завантажити пости
				</p>
			</main>
		);
	} else if (!posts || posts.length === 0) {
		content = (
			<main className="post-list-container">
				<p className="status-message">Немає постів</p>
			</main>
		);
	} else {
		content = <PostList posts={posts} />;
	}

	let authBlock: ReactNode = null;

	if (!isMeLoading) {
		if (user) {
			authBlock = (
				<section className="user-bar">
					<span className="user-email">
						Ви увійшли як {user.email}
					</span>
				</section>
			);
		} else {
			authBlock = <AuthPanel />;
		}
	}

	return (
		<div className="app-wrapper">
			<Header />
			{authBlock}
			{content}
		</div>
	);
}

export default App;
