import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'

type NetworkNavigator = Navigator & { connection?: { saveData?: boolean } }
const saveData = () => Boolean((navigator as NetworkNavigator).connection?.saveData)

/**
 * Muted looping reel. Nothing downloads until the frame is close to the viewport, and it plays only
 * while on screen. Reduced motion and data saver keep the poster.
 */
export function DemoVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduced = usePrefersReducedMotion()
  const [near, setNear] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: '400px' })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = ref.current
    if (!video || !near || reduced || saveData()) return
    // React renders `muted` unreliably as an attribute; the property is what browsers obey.
    video.muted = true
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => undefined)
      else video.pause()
    })
    observer.observe(video)
    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [near, reduced])

  return <video ref={ref} src={near ? src : undefined} poster={near ? poster : undefined} loop muted playsInline preload="none" />
}
