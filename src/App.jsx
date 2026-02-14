import WelcomeSlide from './components/WelcomeSlide'
import LoveCard from './components/LoveCard'
import FinalSlide from './components/FinalSlide'
import { loveCards } from './data/loveTexts'

function App() {
	return (
		<div className='h-screen p-4 overflow-y-scroll snap-y snap-mandatory scroll-smooth bg-love-pink'>
			<WelcomeSlide />
			{loveCards.map((card) => (
				<LoveCard key={card.id} card={card} />
			))}
			<FinalSlide />
		</div>
	)
}

export default App
