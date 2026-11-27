import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Post } from "../types/post.ts";
import type {
	AuthFormData,
	LoginResponse,
	UserResponse,
} from "../types/auth.ts";

export const baseApi = createApi({
	reducerPath: "api",
	baseQuery: fetchBaseQuery({
		baseUrl: "http://localhost:3000",
		credentials: "include",
	}),
	tagTypes: ["Me"],
	endpoints: (builder) => ({
		getPosts: builder.query<Post[], void>({
			query: () => "/posts",
		}),
		getMe: builder.query<UserResponse, void>({
			query: () => "/auth/me",
			providesTags: ["Me"],
		}),
		register: builder.mutation<UserResponse, AuthFormData>({
			query: (body) => ({
				url: "/auth/register",
				method: "POST",
				body,
			}),
		}),
		login: builder.mutation<LoginResponse, AuthFormData>({
			query: (body) => ({
				url: "/auth/login",
				method: "POST",
				body,
			}),
			invalidatesTags: (_result, error) => (error ? [] : ["Me"]),
		}),
	}),
});

export const {
	useGetPostsQuery,
	useGetMeQuery,
	useRegisterMutation,
	useLoginMutation,
} = baseApi;
