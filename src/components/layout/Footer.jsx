import { Copyright, Heart } from 'lucide-react'

export const Footer = () => {
	return (
		<footer className="flex p-3 border-t border-t-zinc-800 justify-between items-center">
			<div className="flex gap-1.5 text-zinc-500 items-center">
				<Copyright size={16} />
				<p>DevNotes</p>
				<p>v1.0.0</p>
			</div>

			<div className="flex gap-1.5 text-zinc-500 items-center">
				<p>build by</p>
				<Heart size="16" />
				<p>Andritach</p>
			</div>
		</footer>
	)
}
