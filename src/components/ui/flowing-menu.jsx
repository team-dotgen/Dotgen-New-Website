import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import "./flowing-menu.css"

function FlowingMenu({
  items = [],
  speed = 16,
  textColor = "#111111",
  bgColor = "#ffffff",
  marqueeBgColor = "#111111",
  marqueeTextColor = "#ffffff",
  borderColor = "rgba(17, 17, 17, 0.08)",
}) {
  return (
    <div className="flow-menu-wrap" style={{ backgroundColor: bgColor }}>
      <nav className="flow-menu" aria-label="How we work steps">
        {items.map((item, index) => (
          <MenuItem
            key={`${item.index}-${index}`}
            {...item}
            speed={speed}
            textColor={textColor}
            marqueeBgColor={marqueeBgColor}
            marqueeTextColor={marqueeTextColor}
            borderColor={borderColor}
          />
        ))}
      </nav>
    </div>
  )
}

function MenuItem({
  index,
  text,
  description,
  image,
  speed,
  textColor,
  marqueeBgColor,
  marqueeTextColor,
  borderColor,
}) {
  const itemRef = useRef(null)
  const marqueeRef = useRef(null)
  const marqueeInnerRef = useRef(null)
  const animationRef = useRef(null)
  const [repetitions, setRepetitions] = useState(4)
  const [isActive, setIsActive] = useState(false)

  const animationDefaults = { duration: 0.72, ease: "expo.out" }

  const distMetric = (x, y, x2, y2) => {
    const xDiff = x - x2
    const yDiff = y - y2
    return xDiff * xDiff + yDiff * yDiff
  }

  const findClosestEdge = (mouseX, mouseY, width, height) => {
    const topEdgeDist = distMetric(mouseX, mouseY, width / 2, 0)
    const bottomEdgeDist = distMetric(mouseX, mouseY, width / 2, height)
    return topEdgeDist < bottomEdgeDist ? "top" : "bottom"
  }

  useEffect(() => {
    const calculateRepetitions = () => {
      if (!marqueeInnerRef.current) return

      const marqueeContent = marqueeInnerRef.current.querySelector(".flow-menu-marquee-part")
      if (!marqueeContent) return

      const contentWidth = marqueeContent.offsetWidth
      const viewportWidth = window.innerWidth
      const needed = Math.ceil(viewportWidth / contentWidth) + 2
      setRepetitions(Math.max(4, needed))
    }

    calculateRepetitions()
    window.addEventListener("resize", calculateRepetitions)
    return () => window.removeEventListener("resize", calculateRepetitions)
  }, [description, image, text])

  useEffect(() => {
    const setupMarquee = () => {
      if (!marqueeInnerRef.current) return

      const marqueeContent = marqueeInnerRef.current.querySelector(".flow-menu-marquee-part")
      if (!marqueeContent) return

      const contentWidth = marqueeContent.offsetWidth
      if (contentWidth === 0) return

      animationRef.current?.kill()
      animationRef.current = gsap.to(marqueeInnerRef.current, {
        x: -contentWidth,
        duration: speed,
        ease: "none",
        repeat: -1,
      })
    }

    const timer = window.setTimeout(setupMarquee, 40)

    return () => {
      window.clearTimeout(timer)
      animationRef.current?.kill()
    }
  }, [image, repetitions, speed, text])

  const handleMouseEnter = (event) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return

    setIsActive(true)

    const rect = itemRef.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const edge = findClosestEdge(x, y, rect.width, rect.height)

    gsap
      .timeline({ defaults: animationDefaults })
      .set(marqueeRef.current, { y: edge === "top" ? "-101%" : "101%" }, 0)
      .set(marqueeInnerRef.current, { y: edge === "top" ? "101%" : "-101%" }, 0)
      .to([marqueeRef.current, marqueeInnerRef.current], { y: "0%" }, 0)
  }

  const handleMouseLeave = (event) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return

    setIsActive(false)

    const rect = itemRef.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const edge = findClosestEdge(x, y, rect.width, rect.height)

    gsap
      .timeline({ defaults: animationDefaults })
      .to(marqueeRef.current, { y: edge === "top" ? "-101%" : "101%" }, 0)
      .to(marqueeInnerRef.current, { y: edge === "top" ? "101%" : "-101%" }, 0)
  }

  return (
    <div
      className={`flow-menu-item ${isActive ? "is-active" : ""}`.trim()}
      ref={itemRef}
      style={{ borderColor }}
    >
      <button
        className="flow-menu-link"
        type="button"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ color: textColor }}
      >
        <span className="flow-menu-index">{index}</span>
        <span className="flow-menu-copy">
          <span className="flow-menu-title">{text}</span>
          <span className="flow-menu-description">{description}</span>
        </span>
      </button>

      <div
        className="flow-menu-marquee"
        ref={marqueeRef}
        style={{ backgroundColor: marqueeBgColor }}
      >
        <div className="flow-menu-marquee-inner-wrap">
          <div className="flow-menu-marquee-inner" ref={marqueeInnerRef} aria-hidden="true">
            {Array.from({ length: repetitions }).map((_, idx) => (
              <div className="flow-menu-marquee-part" key={idx} style={{ color: marqueeTextColor }}>
                <span>{text}</span>
                <div
                  className="flow-menu-marquee-image"
                  style={{ backgroundImage: `url(${image})` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default FlowingMenu
