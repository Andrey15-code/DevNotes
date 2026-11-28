import { CodeXml } from 'lucide-react'
import mainBackground from '../../assets/images/main-bg.png'
import { Footer } from '../../components/layout/Footer'
import { AuthHeader } from './components/AuthHeader'
import { LogRegisterPage } from './components/LogRegisterPage'

export const AuthLayout = () => {
	return (
		<div className="flex min-h-screen flex-col bg-zinc-950 text-white">
			<AuthHeader />
			<main
				className="flex flex-1 items-center bg-cover bg-center bg-no-repeat px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12"
				style={{ backgroundImage: `url(${mainBackground})` }}
			>
				<div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
					<section
						aria-labelledby="auth-brand-title"
						className="flex flex-col items-center text-center lg:min-h-136 lg:justify-center"
					>
						<div className="relative mb-5 grid size-28 place-items-center sm:size-36">
							<div className="absolute inset-2 -rotate-12 rounded-[30%] border border-zinc-500/40" />
							<div className="relative grid size-20 place-items-center rounded-2xl border border-zinc-300/80 bg-zinc-950/70 shadow-xl sm:size-24">
								<CodeXml
									size={48}
									strokeWidth={1.8}
								/>
							</div>
						</div>
						<h1
							id="auth-brand-title"
							className="text-4xl font-semibold sm:text-5xl"
						>
							DevNotes
						</h1>
						<p className="mt-2 text-lg text-zinc-300 sm:text-xl">
							Write. Organize. Build.
						</p>
						<p className="mt-4 max-w-sm text-sm leading-6 text-zinc-400 sm:text-base">
							Your developer notes, organized
							<br className="hidden sm:block" /> in one place.
						</p>
					</section>

					<div className="w-full min-w-0 lg:justify-self-end">
						<LogRegisterPage />
					</div>
				</div>
			</main>
			<Footer />
		</div>
	)
}
