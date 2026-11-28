import { useAuthStore } from '../../auth/store/authStore'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

export const DashboardPage = () => {
	const user = useAuthStore(state => state.user)
	const logout = useAuthStore(state => state.logout)
	const navigate = useNavigate()

	const handleLogout = async () => {
		try {
			await logout()
			toast.success('Logged out successfully')
			navigate('/auth')
		} catch (error) {
			toast.error(error.response?.data?.message || 'Failed to log out')
		}
	}

	return (
		<main className="min-h-screen bg-zinc-950 p-8 text-white">
			<div className="mx-auto max-w-5xl">
				<h1 className="text-3xl font-bold">DevNotes Dashboard</h1>

				<p className="mt-3 text-zinc-400">Welcome, {user?.username}!</p>

				<div className="mt-8 rounded-xl border border-zinc-800 p-6">
					<p className="text-green-400">You are authenticated.</p>

					<p className="mt-2 text-sm text-zinc-400">Email: {user?.email}</p>

					<button
						onClick={handleLogout}
						className="mt-6 rounded-lg border border-zinc-700 px-5 py-2 hover:bg-zinc-800"
					>
						Log out
					</button>
				</div>
			</div>
		</main>
	)
}
