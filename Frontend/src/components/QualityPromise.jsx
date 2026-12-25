import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { photos } from '../assets/assets'
import Photo from './Photo'

const words = 'We check the fabric, the fit and the finish of every piece, so what you buy today is still in your wardrobe years from now.'.split(' ')

// The sentence darkens word by word as it is read down the screen
const QualityPromise = () => {
  const ref = useRef(null)
  const [read, setRead] = useState(() => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? words.length : 0))

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame
    const measure = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (!ref.current) return
        const { top, height } = ref.current.getBoundingClientRect()
        const progress = (window.innerHeight * 0.85 - top) / (height + window.innerHeight * 0.3)
        setRead(Math.round(Math.min(1, Math.max(0, progress)) * words.length))
      })
    }
    measure()
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <section className='bg-ink text-white'>
      <div className='grid lg:grid-cols-2'>
        <Photo src={photos.shirts} alt='White and sand shirts on wooden hangers' className='aspect-[4/3] lg:aspect-auto lg:min-h-[44rem]' />
        <div className='flex flex-col justify-center px-[clamp(1rem,5vw,5rem)] py-16'>
          <h2 ref={ref} className='text-[clamp(1.8rem,3.3vw,3.1rem)] leading-[1.25]'>
            {words.map((word, i) => <span key={i} className='word' style={{ opacity: i < read ? 1 : 0.32 }}>{word} </span>)}
          </h2>
          <Link to='/about' className='link mt-10 self-start font-semibold'>About Forever</Link>
        </div>
      </div>
    </section>
  )
}

export default QualityPromise
