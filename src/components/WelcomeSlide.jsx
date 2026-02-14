import { useState, useEffect, useRef } from 'react'
import { SmallHeartSvg } from './HeartIcons'

const WelcomeSlide = () => {
	const [scrollIndicatorOpacity, setScrollIndicatorOpacity] = useState(1)
	const sectionRef = useRef(null)

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					const opacity = Math.max(0, (entry.intersectionRatio - 0.5) * 2)
					setScrollIndicatorOpacity(opacity)
				})
			},
			{
				threshold: Array.from({ length: 101 }, (_, i) => i / 100),
			},
		)

		const currentSection = sectionRef.current
		if (currentSection) {
			observer.observe(currentSection)
		}

		return () => {
			if (currentSection) {
				observer.unobserve(currentSection)
			}
		}
	}, [])

	return (
		<section
			ref={sectionRef}
			className='h-screen bg-love-pink flex flex-col items-center justify-center px-6 snap-start relative'
			style={{
				fontFamily:
					'"Comic Sans MS", "Chalkboard SE", "Comic Neue", cursive, sans-serif',
			}}
		>
			{/* Декоративные сердечки - 14 штук */}
			<div
				className='absolute top-[8%] left-[5%] opacity-40 floating-heart'
				style={{ width: '35px', height: '35px', animationDelay: '0s' }}
			>
				<SmallHeartSvg style={{ width: '100%', height: '100%' }} />
			</div>
			<div
				className='absolute top-[15%] left-[25%] opacity-35 floating-heart'
				style={{ width: '28px', height: '28px', animationDelay: '1s' }}
			>
				<SmallHeartSvg style={{ width: '100%', height: '100%' }} />
			</div>
			<div
				className='absolute top-[10%] right-[15%] opacity-50 floating-heart'
				style={{ width: '32px', height: '32px', animationDelay: '2s' }}
			>
				<SmallHeartSvg style={{ width: '100%', height: '100%' }} />
			</div>
			<div
				className='absolute top-[25%] right-[8%] opacity-30 floating-heart'
				style={{ width: '26px', height: '26px', animationDelay: '3s' }}
			>
				<SmallHeartSvg style={{ width: '100%', height: '100%' }} />
			</div>
			<div
				className='absolute top-[35%] left-[12%] opacity-45 floating-heart'
				style={{ width: '30px', height: '30px', animationDelay: '0.5s' }}
			>
				<SmallHeartSvg style={{ width: '100%', height: '100%' }} />
			</div>
			<div
				className='absolute top-[42%] right-[20%] opacity-38 floating-heart'
				style={{ width: '24px', height: '24px', animationDelay: '1.5s' }}
			>
				<SmallHeartSvg style={{ width: '100%', height: '100%' }} />
			</div>
			<div
				className='absolute top-[55%] left-[8%] opacity-42 floating-heart'
				style={{ width: '33px', height: '33px', animationDelay: '2.5s' }}
			>
				<SmallHeartSvg style={{ width: '100%', height: '100%' }} />
			</div>
			<div
				className='absolute top-[65%] left-[30%] opacity-35 floating-heart'
				style={{ width: '29px', height: '29px', animationDelay: '3.5s' }}
			>
				<SmallHeartSvg style={{ width: '100%', height: '100%' }} />
			</div>
			<div
				className='absolute top-[70%] right-[12%] opacity-48 floating-heart'
				style={{ width: '31px', height: '31px', animationDelay: '4s' }}
			>
				<SmallHeartSvg style={{ width: '100%', height: '100%' }} />
			</div>
			<div
				className='absolute bottom-[20%] left-[18%] opacity-40 floating-heart'
				style={{ width: '27px', height: '27px', animationDelay: '4.5s' }}
			>
				<SmallHeartSvg style={{ width: '100%', height: '100%' }} />
			</div>
			<div
				className='absolute bottom-[15%] right-[25%] opacity-36 floating-heart'
				style={{ width: '34px', height: '34px', animationDelay: '5s' }}
			>
				<SmallHeartSvg style={{ width: '100%', height: '100%' }} />
			</div>
			<div
				className='absolute bottom-[25%] right-[5%] opacity-44 floating-heart'
				style={{ width: '30px', height: '30px', animationDelay: '5.5s' }}
			>
				<SmallHeartSvg style={{ width: '100%', height: '100%' }} />
			</div>
			<div
				className='absolute bottom-[35%] left-[22%] opacity-32 floating-heart'
				style={{ width: '25px', height: '25px', animationDelay: '1.2s' }}
			>
				<SmallHeartSvg style={{ width: '100%', height: '100%' }} />
			</div>
			<div
				className='absolute bottom-[45%] right-[18%] opacity-46 floating-heart'
				style={{ width: '28px', height: '28px', animationDelay: '2.8s' }}
			>
				<SmallHeartSvg style={{ width: '100%', height: '100%' }} />
			</div>

			<div className='text-center'>
				<h1 className='text-6xl md:text-7xl font-bold text-gray-800 mb-4 tracking-tight'>
					Love is
				</h1>
				<p className='text-2xl md:text-3xl text-gray-600 font-light'>
					14 February
				</p>
			</div>

			<div
				className='absolute bottom-[0px] flex flex-col items-center bounce-arrow transition-opacity duration-300'
				style={{ opacity: scrollIndicatorOpacity }}
			>
				<p className='text-sm text-gray-500 mb-2'>Swipe up</p>
				<svg
					className='w-6 h-6 text-gray-400'
					fill='none'
					stroke='currentColor'
					viewBox='0 0 24 24'
				>
					<path
						strokeLinecap='round'
						strokeLinejoin='round'
						strokeWidth={2}
						d='M19 14l-7 7m0 0l-7-7m7 7V3'
					/>
				</svg>
			</div>
		</section>
	)
}

export default WelcomeSlide
