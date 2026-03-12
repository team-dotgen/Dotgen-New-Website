import React, { memo, useEffect, useMemo, useRef, useState } from "react"
import "./gradual-blur.css"

const DEFAULT_CONFIG = {
  position: "bottom",
  strength: 2,
  height: "6rem",
  divCount: 5,
  exponential: false,
  zIndex: 10,
  animated: false,
  duration: "0.3s",
  easing: "ease-out",
  opacity: 1,
  curve: "linear",
  responsive: false,
  target: "parent",
  className: "",
  style: {},
}

const CURVE_FUNCTIONS = {
  linear: (progress) => progress,
  bezier: (progress) => progress * progress * (3 - 2 * progress),
  "ease-in": (progress) => progress * progress,
  "ease-out": (progress) => 1 - Math.pow(1 - progress, 2),
  "ease-in-out": (progress) =>
    progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2,
}

const mergeConfigs = (...configs) => configs.reduce((accumulator, config) => ({ ...accumulator, ...config }), {})

const getGradientDirection = (position) =>
  ({
    top: "to top",
    bottom: "to bottom",
    left: "to left",
    right: "to right",
  })[position] || "to bottom"

function GradualBlurComponent(props) {
  const containerRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)

  const config = useMemo(() => mergeConfigs(DEFAULT_CONFIG, props), [props])

  const blurDivs = useMemo(() => {
    const divs = []
    const increment = 100 / config.divCount
    const currentStrength =
      isHovered && config.hoverIntensity ? config.strength * config.hoverIntensity : config.strength
    const curveFunction = CURVE_FUNCTIONS[config.curve] || CURVE_FUNCTIONS.linear

    for (let index = 1; index <= config.divCount; index += 1) {
      let progress = index / config.divCount
      progress = curveFunction(progress)

      const blurValue = config.exponential
        ? Math.pow(2, progress * 4) * 0.0625 * currentStrength
        : 0.0625 * (progress * config.divCount + 1) * currentStrength

      const p1 = Math.round((increment * index - increment) * 10) / 10
      const p2 = Math.round(increment * index * 10) / 10
      const p3 = Math.round((increment * index + increment) * 10) / 10
      const p4 = Math.round((increment * index + increment * 2) * 10) / 10

      let gradient = `transparent ${p1}%, black ${p2}%`
      if (p3 <= 100) gradient += `, black ${p3}%`
      if (p4 <= 100) gradient += `, transparent ${p4}%`

      divs.push(
        <div
          key={index}
          style={{
            position: "absolute",
            inset: "0",
            background: "rgba(12, 12, 12, 0.018)",
            maskImage: `linear-gradient(${getGradientDirection(config.position)}, ${gradient})`,
            WebkitMaskImage: `linear-gradient(${getGradientDirection(config.position)}, ${gradient})`,
            backdropFilter: `blur(${blurValue.toFixed(3)}rem)`,
            WebkitBackdropFilter: `blur(${blurValue.toFixed(3)}rem)`,
            opacity: config.opacity,
            transition:
              config.animated && config.animated !== "scroll"
                ? `backdrop-filter ${config.duration} ${config.easing}`
                : undefined,
          }}
        />
      )
    }

    return divs
  }, [config, isHovered])

  const containerStyle = useMemo(() => {
    const isVertical = ["top", "bottom"].includes(config.position)
    const baseStyle = {
      position: config.target === "page" ? "fixed" : "absolute",
      pointerEvents: config.hoverIntensity ? "auto" : "none",
      zIndex: config.target === "page" ? config.zIndex + 100 : config.zIndex,
      ...config.style,
    }

    if (isVertical) {
      baseStyle.height = config.height
      baseStyle.width = "100%"
      baseStyle[config.position] = 0
      baseStyle.left = 0
      baseStyle.right = 0
    } else {
      baseStyle.width = config.width || config.height
      baseStyle.height = "100%"
      baseStyle[config.position] = 0
      baseStyle.top = 0
      baseStyle.bottom = 0
    }

    return baseStyle
  }, [config])

  useEffect(() => {
    if (!containerRef.current) return undefined
    return undefined
  }, [])

  return (
    <div
      ref={containerRef}
      className={`gradual-blur gradual-blur-${config.target} ${config.className}`.trim()}
      style={containerStyle}
      onMouseEnter={config.hoverIntensity ? () => setIsHovered(true) : undefined}
      onMouseLeave={config.hoverIntensity ? () => setIsHovered(false) : undefined}
    >
      <div className="gradual-blur-inner">
        {blurDivs}
      </div>
    </div>
  )
}

const GradualBlur = memo(GradualBlurComponent)

export default GradualBlur
