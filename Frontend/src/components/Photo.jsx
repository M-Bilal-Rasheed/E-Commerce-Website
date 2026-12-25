import { useEffect, useRef, useState } from 'react'

// A photograph that unveils once, the first time it comes into view
const Photo = ({ src, alt, className = '', imgClassName = '' }) => {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); observer.disconnect() }
    }, { threshold: 0.12 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <img src={src} alt={alt} className={`unveil h-full w-full object-cover ${seen ? 'in' : ''} ${imgClassName}`} />
    </div>
  )
}

export default Photo
