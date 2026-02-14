import { useState } from 'react'
import { SmallHeartSvg, BigHeartSvg } from './HeartIcons'

const FinalSlide = () => {
	const [hearts, setHearts] = useState([])
	const [showMessage, setShowMessage] = useState(false)
	const [isAnimating, setIsAnimating] = useState(false)

	const handleHeartClick = () => {
		if (isAnimating) return

		setIsAnimating(true)

		// Показываем сообщение после первого нажатия
		if (!showMessage) {
			setTimeout(() => {
				setShowMessage(true)
			}, 2000)
		}

		// Создаем 30 сердечек
		const newHearts = Array.from({ length: 30 }, (_, i) => ({
			id: Date.now() + i,
			left: Math.random() * 100,
			delay: Math.random() * 1,
			duration: 4 + Math.random() * 2,
			size: 20 + Math.random() * 30,
		}))

		setHearts((prevHearts) => [...prevHearts, ...newHearts])

		// Удаляем эти сердечки через 6 секунд
		setTimeout(() => {
			setHearts((prevHearts) =>
				prevHearts.filter((heart) => !newHearts.find((h) => h.id === heart.id)),
			)
			setIsAnimating(false)
		}, 6000)
	}

	return (
		<section
			className='h-screen bg-love-pink flex flex-col items-center justify-center px-6 snap-start relative overflow-hidden'
			style={{
				fontFamily:
					'"Comic Sans MS", "Chalkboard SE", "Comic Neue", cursive, sans-serif',
			}}
		>
			{/* Летящие сердечки */}
			{hearts.map((heart) => (
				<div
					key={heart.id}
					className='absolute flying-heart'
					style={{
						left: `${heart.left}%`,
						bottom: '-50px',
						animationDelay: `${heart.delay}s`,
						animationDuration: `${heart.duration}s`,
						width: `${heart.size}px`,
						height: `${heart.size}px`,
					}}
				>
					<SmallHeartSvg style={{ width: '100%', height: '100%' }} />
				</div>
			))}

			{/* Сообщение "Люблю тебя" */}
			{showMessage && (
				<div
					className='text-center absolute top-1/4'
					style={{
						animation: 'fadeIn 1s ease-in-out',
					}}
				>
					<h1 className='text-6xl md:text-7xl font-bold text-red-600'>
						Люблю тебя
					</h1>
				</div>
			)}

			{/* Большое сердце */}
			<button
				onClick={handleHeartClick}
				disabled={isAnimating}
				style={{
					width: '35vmin',
					height: '35vmin',
					background: 'none',
					border: 'none',
					padding: 0,
					cursor: isAnimating ? 'not-allowed' : 'pointer',
					opacity: isAnimating ? 0.5 : 1,
					transition: 'transform 0.2s, opacity 0.2s',
				}}
				onMouseEnter={(e) =>
					!isAnimating && (e.currentTarget.style.transform = 'scale(1.1)')
				}
				onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
				onMouseDown={(e) =>
					!isAnimating && (e.currentTarget.style.transform = 'scale(0.95)')
				}
				onMouseUp={(e) =>
					!isAnimating && (e.currentTarget.style.transform = 'scale(1.1)')
				}
			>
				<BigHeartSvg style={{ width: '100%', height: '100%' }} />
			</button>
		</section>
	)
}

export default FinalSlide
