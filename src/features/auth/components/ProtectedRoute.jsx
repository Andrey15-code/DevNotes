import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export const ProtectedRoute = () => {
	const isAuthenticated = useAuthStore(state => state.isAuthenticated)

	const isLoading = useAuthStore(state => state.isLoading)

	if (isLoading) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">
				Loading...
			</div>
		)
	}

	if (!isAuthenticated) {
		return (
			<Navigate
				to="/auth"
				replace
			/>
		)
	}

	return <Outlet />
}
