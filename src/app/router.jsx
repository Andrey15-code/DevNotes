import { createBrowserRouter, Navigate } from 'react-router-dom'

import { AuthLayout } from '../features/auth/AuthLayout'
import { ProtectedRoute } from '../features/auth/components/ProtectedRoute'
import { DashboardPage } from '../features/dashboard/pages/DashboardPage'

export const router = createBrowserRouter([
	{
		path: '/auth',
		element: <AuthLayout />
	},
	{
		element: <ProtectedRoute />,
		children: [
			{
				path: '/dashboard',
				element: <DashboardPage />
			}
		]
	},
	{
		path: '*',
		element: (
			<Navigate
				to="/dashboard"
				replace
			/>
		)
	}
])
