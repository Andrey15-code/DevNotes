import { create } from 'zustand'
import { authService } from '../services/auth.service'

let initializationPromise = null

export const useAuthStore = create((set, get) => ({
	user: null,
	isAuthenticated: false,
	isLoading: true,
	isInitialized: false,

	initializeAuth: () => {
		if (get().isInitialized) return initializationPromise
		if (initializationPromise) return initializationPromise

		initializationPromise = (async () => {
			try {
				const response = await authService.getMe()
				const user = response.data.user

				set({
					user,
					isAuthenticated: Boolean(user)
				})
			} catch {
				set({
					user: null,
					isAuthenticated: false
				})
			} finally {
				initializationPromise = null
				set({
					isLoading: false,
					isInitialized: true
				})
			}
		})()

		return initializationPromise
	},

	register: async data => {
		const response = await authService.register(data)
		const user = response.data.user

		set({
			user,
			isAuthenticated: true
		})

		return response
	},

	login: async data => {
		const response = await authService.login(data)
		const user = response.data.user

		set({
			user,
			isAuthenticated: true
		})

		return response
	},

	logout: async () => {
		await authService.logout()

		set({
			user: null,
			isAuthenticated: false
		})
	}
}))
