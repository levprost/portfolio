import { useState, useEffect } from 'react'
import { SWEEP_MS } from '../../scripts/useLoader'
import './Loader.scss'

function Loader() {
  const [fading, setFading] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const timer = setTimeout(() => setFading(true), SWEEP_MS)
    return () => {
      document.body.style.overflow = ''
      clearTimeout(timer)
    }
  }, [])

  return (
    <div
      className={`loader${fading ? ' loader--fading' : ''}`}
      aria-hidden="true"
    >
      <div className="loader__ring">
        <span className="loader__sl">SL</span>
      </div>
    </div>
  )
}

export default Loader
