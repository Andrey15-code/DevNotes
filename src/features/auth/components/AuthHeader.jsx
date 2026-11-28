import { CodeXml, Sun } from 'lucide-react'

export const AuthHeader = () => {
	return (
		<header className="flex p-3 border-b border-b-zinc-800 justify-between">
			<div className="flex items-center gap-3">
				<CodeXml
					color="white"
					size="32"
				/>
				<p className="text-xl">DEVNOTES</p>
			</div>
			<button className="size-10 flex items-center justify-center rounded-full transition-colors duration-200 hover:bg-zinc-800">
				<Sun size={24} />
			</button>
		</header>
	)
}
