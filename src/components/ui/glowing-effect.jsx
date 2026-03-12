import { memo, useCallback, useEffect, useRef } from "react"
import { animate } from "motion/react"

function cn(...classes) {
  return classes.filter(Boolean).join(" ")
}

const GlowingEffect = memo(function GlowingEffect({
  blur = 0,
  inactiveZone = 0.7,
  proximity = 0,
  spread = 20,
  variant = "default",
  glow = false,
  className,
  disabled = true,
  movementDuration = 0.9,
  borderWidth = 1,
}) {
  const containerRef = useRef(null)
  const lastPosition = useRef({ x: 0, y: 0 })
  const animationFrameRef = useRef(0)

  const handleMove = useCallback(
    (event) => {
      if (!containerRef.current) return

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }

      animationFrameRef.current = requestAnimationFrame(() => {
        const element = containerRef.current
        if (!element) return

        const { left, top, width, height } = element.getBoundingClientRect()
        const pointerX = event?.x ?? lastPosition.current.x
        const pointerY = event?.y ?? lastPosition.current.y

        if (event) {
          lastPosition.current = { x: pointerX, y: pointerY }
        }

        const centerX = left + width * 0.5
        const centerY = top + height * 0.5
        const distanceFromCenter = Math.hypot(pointerX - centerX, pointerY - centerY)
        const inactiveRadius = 0.5 * Math.min(width, height) * inactiveZone

        if (distanceFromCenter < inactiveRadius) {
          element.style.setProperty("--active", "0")
          return
        }

        const isActive =
          pointerX > left - proximity &&
          pointerX < left + width + proximity &&
          pointerY > top - proximity &&
          pointerY < top + height + proximity

        element.style.setProperty("--active", isActive ? "1" : "0")
        if (!isActive) return

        const currentAngle = Number.parseFloat(element.style.getPropertyValue("--start")) || 0
        const targetAngle =
          (180 * Math.atan2(pointerY - centerY, pointerX - centerX)) / Math.PI + 90
        const angleDiff = ((targetAngle - currentAngle + 180) % 360) - 180
        const nextAngle = currentAngle + angleDiff

        animate(currentAngle, nextAngle, {
          duration: movementDuration,
          ease: [0.16, 1, 0.3, 1],
          onUpdate: (value) => {
            element.style.setProperty("--start", String(value))
          },
        })
      })
    },
    [inactiveZone, proximity, movementDuration]
  )

  useEffect(() => {
    if (disabled) return undefined

    const handleScroll = () => handleMove()
    const handlePointerMove = (event) => handleMove(event)

    window.addEventListener("scroll", handleScroll, { passive: true })
    document.body.addEventListener("pointermove", handlePointerMove, { passive: true })

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      window.removeEventListener("scroll", handleScroll)
      document.body.removeEventListener("pointermove", handlePointerMove)
    }
  }, [disabled, handleMove])

  return (
    <>
      <div
        className={cn(
          "glow-effect-fallback",
          glow && "is-glow",
          variant === "white" && "is-white",
          disabled && "is-visible"
        )}
      />
      <div
        ref={containerRef}
        className={cn(
          "glow-effect-layer",
          glow && "is-glow",
          blur > 0 && "is-blur",
          variant === "white" && "is-white",
          disabled && "is-hidden",
          className
        )}
        style={{
          "--blur": `${blur}px`,
          "--spread": spread,
          "--start": "0",
          "--active": "0",
          "--glow-border-width": `${borderWidth}px`,
          "--repeating-conic-gradient-times": "5",
          "--gradient":
            variant === "white"
              ? `repeating-conic-gradient(
                  from 236.84deg at 50% 50%,
                  rgba(255,255,255,0.92),
                  rgba(255,255,255,0.92) calc(25% / var(--repeating-conic-gradient-times))
                )`
              : `radial-gradient(circle, rgba(255,173,160,0.72) 9%, rgba(255,173,160,0) 18%),
                radial-gradient(circle at 35% 35%, rgba(255,88,96,0.78) 4%, rgba(255,88,96,0) 14%),
                radial-gradient(circle at 60% 60%, rgba(144,23,58,0.74) 10%, rgba(144,23,58,0) 18%),
                radial-gradient(circle at 40% 62%, rgba(222,34,77,0.75) 8%, rgba(222,34,77,0) 18%),
                repeating-conic-gradient(
                  from 236.84deg at 50% 50%,
                  #ffada0 0%,
                  #ff5860 calc(25% / var(--repeating-conic-gradient-times)),
                  #de224d calc(50% / var(--repeating-conic-gradient-times)),
                  #90173a calc(75% / var(--repeating-conic-gradient-times)),
                  #ffada0 calc(100% / var(--repeating-conic-gradient-times))
                )`,
        }}
      >
        <div className="glow-effect-core" />
      </div>
    </>
  )
})

export { GlowingEffect }
