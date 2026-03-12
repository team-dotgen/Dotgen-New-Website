import { Children, cloneElement, forwardRef, isValidElement, useEffect, useRef } from "react"
import gsap from "gsap"
import "./card-swap.css"

const Card = forwardRef(function Card({ customClass = "", className = "", ...rest }, ref) {
  return (
    <article
      ref={ref}
      {...rest}
      className={`card-swap-item ${customClass} ${className}`.trim()}
    />
  )
})

const makeSlot = (index, distX, distY, total) => ({
  x: index * distX,
  y: -index * distY,
  z: -index * distX * 1.45,
  zIndex: total - index,
})

const setCardPosition = (element, slot, skewAmount) => {
  gsap.set(element, {
    x: slot.x,
    y: slot.y,
    z: slot.z,
    xPercent: -50,
    yPercent: -50,
    skewY: skewAmount,
    transformOrigin: "center center",
    zIndex: slot.zIndex,
    force3D: true,
  })
}

function CardSwap({
  width = 520,
  height = 520,
  cardDistance = 58,
  verticalDistance = 68,
  delay = 4800,
  pauseOnHover = false,
  skewAmount = 4,
  easing = "elastic",
  onCardClick,
  children,
}) {
  const childArrayRef = useRef([])
  childArrayRef.current = Children.toArray(children)

  const refsRef = useRef([])
  const orderRef = useRef([])
  const timelineRef = useRef(null)
  const intervalRef = useRef(null)
  const containerRef = useRef(null)

  if (refsRef.current.length !== childArrayRef.current.length) {
    refsRef.current = childArrayRef.current.map(
      (_, index) => refsRef.current[index] ?? { current: null }
    )
  }

  if (orderRef.current.length !== childArrayRef.current.length) {
    orderRef.current = Array.from({ length: childArrayRef.current.length }, (_, index) => index)
  }

  useEffect(() => {
    const total = refsRef.current.length
    if (!total) return undefined

    const config =
      easing === "elastic"
        ? {
            ease: "elastic.out(0.72, 0.9)",
            durDrop: 1.55,
            durMove: 1.25,
            durReturn: 1.2,
            promoteOverlap: 0.82,
            returnDelay: 0.06,
          }
        : {
            ease: "power2.inOut",
            durDrop: 0.85,
            durMove: 0.85,
            durReturn: 0.8,
            promoteOverlap: 0.45,
            returnDelay: 0.16,
          }

    const positionAll = (order, animate = false) => {
      const tl = animate ? gsap.timeline() : null

      order.forEach((cardIndex, visualIndex) => {
        const element = refsRef.current[cardIndex]?.current
        if (!element) return

        const slot = makeSlot(visualIndex, cardDistance, verticalDistance, total)

        if (!animate) {
          setCardPosition(element, slot, skewAmount)
          return
        }

        tl.set(element, { zIndex: slot.zIndex }, 0)
        tl.to(
          element,
          {
            x: slot.x,
            y: slot.y,
            z: slot.z,
            skewY: visualIndex === 0 ? 0 : skewAmount,
            duration: config.durMove,
            ease: config.ease,
          },
          visualIndex * 0.06
        )
      })

      return tl
    }

    const restartInterval = () => {
      window.clearInterval(intervalRef.current)
      intervalRef.current = window.setInterval(runAutoSwap, delay)
    }

    const bringCardToFront = (clickedIndex) => {
      if (timelineRef.current) {
        timelineRef.current.kill()
      }

      const existingOrder = orderRef.current
      const selectedPosition = existingOrder.indexOf(clickedIndex)
      if (selectedPosition === -1) return

      const nextOrder = [
        clickedIndex,
        ...existingOrder.filter((index) => index !== clickedIndex),
      ]

      orderRef.current = nextOrder
      timelineRef.current = positionAll(nextOrder, true)
      restartInterval()
      onCardClick?.(clickedIndex)
    }

    const runAutoSwap = () => {
      if (orderRef.current.length < 2) return

      const [front, ...rest] = orderRef.current
      const frontElement = refsRef.current[front]?.current
      if (!frontElement) return

      const tl = gsap.timeline()
      timelineRef.current = tl

      tl.to(frontElement, {
        y: "+=460",
        skewY: 0,
        duration: config.durDrop,
        ease: config.ease,
      })

      tl.addLabel("promote", `-=${config.durDrop * config.promoteOverlap}`)

      rest.forEach((cardIndex, visualIndex) => {
        const element = refsRef.current[cardIndex]?.current
        if (!element) return

        const slot = makeSlot(visualIndex, cardDistance, verticalDistance, total)
        tl.set(element, { zIndex: slot.zIndex }, "promote")
        tl.to(
          element,
          {
            x: slot.x,
            y: slot.y,
            z: slot.z,
            skewY: visualIndex === 0 ? 0 : skewAmount,
            duration: config.durMove,
            ease: config.ease,
          },
          `promote+=${visualIndex * 0.08}`
        )
      })

      const backSlot = makeSlot(total - 1, cardDistance, verticalDistance, total)
      tl.addLabel("return", `promote+=${config.durMove * config.returnDelay}`)
      tl.call(() => {
        gsap.set(frontElement, { zIndex: backSlot.zIndex })
      }, null, "return")
      tl.to(
        frontElement,
        {
          x: backSlot.x,
          y: backSlot.y,
          z: backSlot.z,
          skewY: skewAmount,
          duration: config.durReturn,
          ease: config.ease,
        },
        "return"
      )

      tl.call(() => {
        orderRef.current = [...rest, front]
      })
    }

    refsRef.current.forEach((ref, index) => {
      if (ref.current) {
        const slot = makeSlot(index, cardDistance, verticalDistance, total)
        setCardPosition(ref.current, slot, index === 0 ? 0 : skewAmount)
      }
    })

    restartInterval()

    const node = containerRef.current
    const pause = () => {
      timelineRef.current?.pause()
      window.clearInterval(intervalRef.current)
    }
    const resume = () => {
      timelineRef.current?.play()
      restartInterval()
    }
    const handleFocusCard = (event) => {
      bringCardToFront(event.detail)
    }

    if (pauseOnHover && node) {
      node.addEventListener("mouseenter", pause)
      node.addEventListener("mouseleave", resume)
    }

    node?.addEventListener("cardswap:focus", handleFocusCard)

    return () => {
      timelineRef.current?.kill()
      window.clearInterval(intervalRef.current)
      if (pauseOnHover && node) {
        node.removeEventListener("mouseenter", pause)
        node.removeEventListener("mouseleave", resume)
      }
      node?.removeEventListener("cardswap:focus", handleFocusCard)
    }
  }, [cardDistance, children, delay, easing, onCardClick, pauseOnHover, skewAmount, verticalDistance])

  const renderedChildren = childArrayRef.current.map((child, index) => {
    if (!isValidElement(child)) return child

    return cloneElement(child, {
      key: index,
      ref: refsRef.current[index],
      style: { width, height, ...(child.props.style ?? {}) },
      onClick: (event) => {
        child.props.onClick?.(event)
        containerRef.current?.dispatchEvent(
          new CustomEvent("cardswap:focus", { detail: index })
        )
      },
    })
  })

  return (
    <div
      ref={containerRef}
      className="card-swap-shell"
      style={{ width, height }}
    >
      <div className="card-swap-container">{renderedChildren}</div>
    </div>
  )
}

export default CardSwap
export { Card }
