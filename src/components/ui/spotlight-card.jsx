import { useEffect, useRef } from "react"

const glowColorMap = {
  blue: { base: 220, spread: 200 },
  purple: { base: 280, spread: 300 },
  green: { base: 120, spread: 200 },
  red: { base: 0, spread: 200 },
  orange: { base: 30, spread: 200 },
}

const sizeMap = {
  sm: { width: "12rem", height: "16rem" },
  md: { width: "16rem", height: "20rem" },
  lg: { width: "20rem", height: "24rem" },
}

function GlowCard({
  children,
  className = "",
  glowColor = "blue",
  size = "md",
  width,
  height,
  customSize = false,
}) {
  const cardRef = useRef(null)

  useEffect(() => {
    const syncPointer = (e) => {
      const { clientX: x, clientY: y } = e

      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect()
        const localX = x - rect.left
        const localY = y - rect.top
        const localXp = rect.width ? localX / rect.width : 0
        const localYp = rect.height ? localY / rect.height : 0

        cardRef.current.style.setProperty("--x", localX.toFixed(2))
        cardRef.current.style.setProperty("--xp", localXp.toFixed(2))
        cardRef.current.style.setProperty("--y", localY.toFixed(2))
        cardRef.current.style.setProperty("--yp", localYp.toFixed(2))
      }
    }

    document.addEventListener("pointermove", syncPointer)
    return () => document.removeEventListener("pointermove", syncPointer)
  }, [])

  const { base, spread } = glowColorMap[glowColor] || glowColorMap.blue

  const getSizingStyle = () => {
    if (customSize) {
      const s = {}
      if (width !== undefined) s.width = typeof width === "number" ? `${width}px` : width
      if (height !== undefined) s.height = typeof height === "number" ? `${height}px` : height
      return s
    }

    const preset = sizeMap[size] || sizeMap.md
    return { width: preset.width, height: preset.height }
  }

  const baseStyle = {
    "--base": base,
    "--spread": spread,
    "--radius": "18",
    "--border": "2",
    "--backdrop": "hsl(0 0% 100% / 0.025)",
    "--backup-border": "hsl(0 0% 100% / 0.09)",
    "--size": "220",
    "--outer": "1",
    "--border-size": "calc(var(--border, 2) * 1px)",
    "--spotlight-size": "calc(var(--size, 220) * 1px)",
    "--hue": "calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))",
    "--saturation": "78",
    "--lightness": "56",
    "--bg-spot-opacity": "0",
    "--border-spot-opacity": "0.16",
    "--border-light-opacity": "0.06",
    backgroundImage:
      "radial-gradient(var(--spotlight-size) var(--spotlight-size) at calc(var(--x, 0) * 1px) calc(var(--y, 0) * 1px), hsl(var(--hue, 210) calc(var(--saturation, 100) * 1%) calc(var(--lightness, 70) * 1%) / var(--bg-spot-opacity, 0.1)), transparent)",
    backgroundColor: "var(--backdrop, transparent)",
    backgroundSize: "calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))",
    backgroundPosition: "50% 50%",
    backgroundAttachment: "fixed",
    border: "var(--border-size) solid var(--backup-border)",
    position: "relative",
    touchAction: "none",
    borderRadius: "calc(var(--radius) * 1px)",
    overflow: "hidden",
    isolation: "isolate",
    padding: 0,
    display: "grid",
    transition:
      "border-color 260ms ease, box-shadow 300ms cubic-bezier(0.22, 1, 0.36, 1), background-color 260ms ease",
    ...getSizingStyle(),
  }

  const beforeAfterStyles = `
    [data-glow]::before,
    [data-glow]::after {
      pointer-events: none;
      content: "";
      position: absolute;
      inset: calc(var(--border-size) * -1);
      border: var(--border-size) solid transparent;
      border-radius: calc(var(--radius) * 1px);
      background-attachment: fixed;
      background-size: calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)));
      background-repeat: no-repeat;
      background-position: 50% 50%;
      mask: linear-gradient(transparent, transparent), linear-gradient(white, white);
      mask-clip: padding-box, border-box;
      mask-composite: intersect;
      z-index: 2;
    }

    [data-glow]::before {
      background-image: radial-gradient(
        calc(var(--spotlight-size) * 0.75) calc(var(--spotlight-size) * 0.75) at
        calc(var(--x, 0) * 1px)
        calc(var(--y, 0) * 1px),
        hsl(var(--hue, 210) calc(var(--saturation, 100) * 1%) calc(var(--lightness, 50) * 1%) / var(--border-spot-opacity, 1)),
        transparent 100%
      );
      filter: brightness(1.55) saturate(1.05);
      opacity: 0.72;
      transition: opacity 280ms ease, filter 280ms ease;
    }

    [data-glow]::after {
      background-image: radial-gradient(
        calc(var(--spotlight-size) * 0.5) calc(var(--spotlight-size) * 0.5) at
        calc(var(--x, 0) * 1px)
        calc(var(--y, 0) * 1px),
        hsl(0 100% 100% / var(--border-light-opacity, 1)),
        transparent 100%
      );
      opacity: 0.4;
      transition: opacity 280ms ease;
    }

    [data-glow] > [data-glow] {
      position: absolute;
      inset: 0;
      opacity: var(--outer, 1);
      border-radius: calc(var(--radius) * 1px);
      border-width: calc(var(--border-size) * 16);
      filter: blur(calc(var(--border-size) * 8));
      background: none;
      pointer-events: none;
      border: none;
      z-index: 1;
    }

    [data-glow] > [data-glow]::before {
      inset: -8px;
      border-width: 8px;
    }

    [data-glow]:hover,
    [data-glow]:focus-visible {
      --bg-spot-opacity: 0.12;
      --border-spot-opacity: 0.92;
      --border-light-opacity: 0.52;
      --saturation: 96;
      --lightness: 62;
      box-shadow: 0 0 0 1px hsl(var(--hue, 210) 88% 66% / 0.22);
    }

    [data-glow]:hover::before,
    [data-glow]:focus-visible::before {
      opacity: 1;
      filter: brightness(1.95) saturate(1.2);
    }

    [data-glow]:hover::after,
    [data-glow]:focus-visible::after {
      opacity: 0.9;
    }
  `

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: beforeAfterStyles }} />
      <div ref={cardRef} data-glow style={baseStyle} className={className}>
        <div data-glow />
        {children}
      </div>
    </>
  )
}

export { GlowCard }
