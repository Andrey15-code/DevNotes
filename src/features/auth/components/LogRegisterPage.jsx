import { zodResolver } from '@hookform/resolvers/zod'
import {
	ArrowRight,
	Eye,
	EyeOff,
	GitFork,
	LockKeyhole,
	LogIn,
	Mail,
	UserRoundPlus
} from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { loginSchema, registerSchema } from '../schemas/authSchemas.js'
import { useAuthStore } from '../store/authStore'

export const LogRegisterPage = () => {
	const [isRegister, setIsRegister] = useState(false)
	const [showPassword, setShowPassword] = useState(false)

	const login = useAuthStore(state => state.login)
	const register = useAuthStore(state => state.register)
	const logout = useAuthStore(state => state.logout)

	const user = useAuthStore(state => state.user)
	const isAuthenticated = useAuthStore(state => state.isAuthenticated)

	const navigate = useNavigate()

	const {
		register: registerField,
		handleSubmit,
		reset,
		formState: { errors, isSubmitting }
	} = useForm({
		resolver: zodResolver(isRegister ? registerSchema : loginSchema),
		mode: 'onBlur',
		shouldUnregister: true
	})

	const onSubmit = async data => {
		try {
			if (isRegister) {
				await register({
					username: data.username,
					email: data.email,
					password: data.password
				})

				toast.success('Account created successfully')
			} else {
				await login({
					email: data.email,
					password: data.password
				})

				toast.success('Logged in successfully')
			}

			reset()
			navigate('/dashboard')
		} catch (error) {
			const message = error.response?.data?.message || 'Something went wrong'

			toast.error(message)
		}
	}

	const switchMode = mode => {
		setIsRegister(mode)
		reset()
		setShowPassword(false)
	}

	const handleLogout = async () => {
		try {
			await logout()
			reset()
			toast.success('Logged out successfully')
		} catch (error) {
			toast.error(error.response?.data?.message || 'Failed to log out')
		}
	}

	const inputClass =
		'w-full rounded-lg border border-zinc-700 bg-transparent px-4 py-3 text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-zinc-400 [&:-webkit-autofill]:[-webkit-text-fill-color:white] [&:-webkit-autofill]:[transition:background-color:9999s_ease-in-out_0s]'

	const errorClass = 'mt-1 text-sm text-red-400'

	return (
		<div className="mx-auto w-full max-w-130 rounded-xl border border-zinc-700 bg-zinc-950/80 text-zinc-100 shadow-2xl">
			{isAuthenticated ? (
				<div className="p-7">
					<h2 className="text-2xl font-semibold">Welcome, {user?.username}!</h2>

					<p className="mt-2 text-sm text-zinc-400">{user?.email}</p>

					<div className="mt-6 rounded-lg border border-zinc-800 p-4">
						<p className="text-sm text-green-400">You are authenticated</p>
					</div>

					<button
						type="button"
						onClick={handleLogout}
						className="mt-5 w-full rounded-lg border border-zinc-700 py-3 transition-colors hover:bg-zinc-900"
					>
						Log out
					</button>
				</div>
			) : (
				<>
					{/* Tabs */}
					<div className="flex border-b border-zinc-800">
						<button
							type="button"
							onClick={() => switchMode(false)}
							className={`flex flex-1 items-center justify-center gap-2 border-b-2 py-4 text-sm transition-colors sm:gap-3 sm:py-5 sm:text-base ${
								!isRegister
									? 'border-white text-white'
									: 'border-transparent text-zinc-500 hover:text-zinc-300'
							}`}
						>
							<LogIn size={22} />
							Sign In
						</button>

						<button
							type="button"
							onClick={() => switchMode(true)}
							className={`flex flex-1 items-center justify-center gap-2 border-b-2 py-4 text-sm transition-colors sm:gap-3 sm:py-5 sm:text-base ${
								isRegister
									? 'border-white text-white'
									: 'border-transparent text-zinc-500 hover:text-zinc-300'
							}`}
						>
							<UserRoundPlus size={22} />
							Register
						</button>
					</div>

					{/* Form */}
					<div className="p-5 sm:p-7">
						<h2 className="text-2xl font-semibold sm:text-3xl">
							{isRegister ? 'Create account' : 'Welcome back'}
						</h2>

						<p className="mt-1 mb-6 text-zinc-400">
							{isRegister
								? 'Create your DevNotes account'
								: 'Sign in to your DevNotes account'}
						</p>

						<form
							onSubmit={handleSubmit(onSubmit)}
							className="space-y-4"
							noValidate
						>
							{/* Username */}
							{isRegister && (
								<div>
									<label className="mb-2 block text-sm text-zinc-300">
										Username
									</label>

									<input
										type="text"
										placeholder="Your username"
										{...registerField('username')}
										className={inputClass}
									/>

									{errors.username && (
										<p className={errorClass}>{errors.username.message}</p>
									)}
								</div>
							)}

							{/* Email */}
							<div>
								<label className="mb-2 block text-sm text-zinc-300">
									Email address
								</label>

								<div className="flex items-center gap-3 rounded-lg border border-zinc-700 px-3 focus-within:border-zinc-400">
									<Mail
										size={20}
										className="text-zinc-400"
									/>

									<input
										type="email"
										placeholder="you@example.com"
										{...registerField('email')}
										className="w-full bg-transparent py-3 text-white outline-none placeholder:text-zinc-600 [&:-webkit-autofill]:[-webkit-text-fill-color:white] [&:-webkit-autofill]:[transition:background-color:9999s_ease-in-out_0s]"
									/>
								</div>

								{errors.email && (
									<p className={errorClass}>{errors.email.message}</p>
								)}
							</div>

							{/* Password */}
							<div>
								<label className="mb-2 block text-sm text-zinc-300">
									Password
								</label>

								<div className="flex items-center gap-3 rounded-lg border border-zinc-700 px-3 focus-within:border-zinc-400">
									<LockKeyhole
										size={20}
										className="text-zinc-400"
									/>

									<input
										type={showPassword ? 'text' : 'password'}
										placeholder="Enter your password"
										{...registerField('password')}
										className="w-full bg-transparent py-3 text-white outline-none placeholder:text-zinc-600 [&:-webkit-autofill]:[-webkit-text-fill-color:white] [&:-webkit-autofill]:[transition:background-color:9999s_ease-in-out_0s]"
									/>

									<button
										type="button"
										onClick={() => setShowPassword(prev => !prev)}
										className="text-zinc-400 hover:text-white"
										aria-label="Toggle password visibility"
									>
										{showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
									</button>
								</div>

								{errors.password && (
									<p className={errorClass}>{errors.password.message}</p>
								)}
							</div>

							{/* Confirm password */}
							{isRegister && (
								<div>
									<label className="mb-2 block text-sm text-zinc-300">
										Confirm password
									</label>

									<input
										type="password"
										placeholder="Repeat your password"
										{...registerField('confirmPassword')}
										className={inputClass}
									/>

									{errors.confirmPassword && (
										<p className={errorClass}>
											{errors.confirmPassword.message}
										</p>
									)}
								</div>
							)}

							{/* Remember me */}
							{!isRegister && (
								<div className="flex items-center justify-between text-sm">
									<label className="flex items-center gap-2 text-zinc-300">
										<input
											type="checkbox"
											className="size-5 accent-white"
										/>
										Remember me
									</label>

									<button
										type="button"
										className="text-zinc-300 underline underline-offset-4 hover:text-white"
										onClick={() =>
											toast.info('Password recovery is coming soon')
										}
									>
										Forgot password?
									</button>
								</div>
							)}

							{/* Submit */}
							<button
								type="submit"
								disabled={isSubmitting}
								className="flex w-full items-center justify-center gap-3 rounded-lg border border-white py-3 transition-colors duration-200 hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
							>
								<ArrowRight size={22} />

								{isSubmitting
									? 'Please wait...'
									: isRegister
										? 'Create account'
										: 'Sign in'}
							</button>
						</form>

						{/* Divider */}
						<div className="my-4 flex items-center gap-4 text-sm text-zinc-500">
							<div className="h-px flex-1 bg-zinc-800" />
							or
							<div className="h-px flex-1 bg-zinc-800" />
						</div>

						<button
							type="button"
							onClick={() => toast.info('GitHub authentication is coming soon')}
							className="flex w-full items-center justify-center gap-3 rounded-lg border border-zinc-700 py-3 transition-colors hover:bg-zinc-900"
						>
							<GitFork size={20} />
							Continue with GitHub
						</button>

						{/* Bottom text */}
						<p className="mt-5 text-center text-sm text-zinc-400">
							{isRegister
								? 'Already have an account?'
								: "Don't have an account?"}

							<button
								type="button"
								onClick={() => switchMode(!isRegister)}
								className="ml-2 text-white underline underline-offset-4 hover:text-zinc-300"
							>
								{isRegister ? 'Sign in' : 'Create account'}
							</button>
						</p>
					</div>
				</>
			)}
		</div>
	)
}
