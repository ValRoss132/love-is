import HeartIcon from './HeartIcon'

const LoveCard = ({ card }) => {
	return (
		<section className='h-screen bg-love-pink flex items-center justify-center px-8 py-10 snap-start'>
			<div
				className='border-[1px] border-black rounded-xl box-border w-full max-w-[400px] max-h-[85vh] aspect-square flex flex-col transition-transform hover:scale-[1.02] active:scale-[0.98]'
				style={{
					padding: '0.5rem 1rem',
					backgroundColor: '#FFF9F0',
					boxShadow: '0 0 0 5px white, 0 10px 30px rgba(0,0,0,0.2)',
					fontFamily:
						'"Comic Sans MS", "Chalkboard SE", "Comic Neue", cursive, sans-serif',
				}}
			>
				{/* Header */}
				<div className='flex justify-between items-start mb-4'>
					<div className='flex flex-col text-left'>
						<span className='text-sm font-medium text-gray-800'>
							Любовь это…
						</span>
						<span className='text-xs font-light text-gray-600 italic'>
							Love is…
						</span>
					</div>
					<HeartIcon size={32} />
				</div>
				{/* Image Container */}
				<div className='flex-1 flex items-center justify-center mb-4'>
					<div className='w-full aspect-square rounded-lg overflow-hidden border-none'>
						<img
							src={card.image}
							alt='Love illustration'
							className='w-full h-full object-cover'
						/>
					</div>
				</div>
				{/* Text */}
				<div className='text-left mb-[1rem]'>
					<p className='m-none text-base font-medium text-gray-800'>
						{card.textRu}
					</p>
					<p className='m-none text-sm font-light text-gray-600 italic'>
						{card.textEn}
					</p>
				</div>
				{/* Footer */}
				<div className='mt-4 text-[10px] text-gray-600'>
					<div className='flex justify-between items-end'>
						<div className='flex flex-col text-left font-bold leading-tight'>
							<span>© 1995 MINIKIM CARIBBEAN NV.</span>
							<span className='italic'>Dandy Sakız ve Şekerleme San. A.Ş.</span>
						</div>
					</div>
					<div className='flex justify-between items-end text-center text-[10px] font-medium mt-[5px]'>
						<span>®</span>
						<span className='justify-self-center'>Серия 4, 4th Series</span>
						<span className='text-[1rem] text-right font-bold text-gray-700 mr-[-10px]'>
							{card.id}
						</span>
					</div>
				</div>
			</div>
		</section>
	)
}

export default LoveCard
