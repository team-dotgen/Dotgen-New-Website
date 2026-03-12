import { useEffect, useRef, useState } from "react"
import { Instagram, Linkedin, Mail } from "lucide-react"
import { motion } from "motion/react"
import { Link } from "react-router-dom"
import LiquidMetalButton from "./liquid-metal-button"
import Grainient from "./grainient"
import "./hover-footer.css"

function cn(...classes) {
  return classes.filter(Boolean).join(" ")
}

export function TextHoverEffect({ text, duration, className }) {
  const svgRef = useRef(null)
  const [cursor, setCursor] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const [maskPosition, setMaskPosition] = useState({ cx: "50%", cy: "50%" })

  useEffect(() => {
    if (!svgRef.current) return

    const svgRect = svgRef.current.getBoundingClientRect()
    const cxPercentage = ((cursor.x - svgRect.left) / svgRect.width) * 100
    const cyPercentage = ((cursor.y - svgRect.top) / svgRect.height) * 100

    setMaskPosition({
      cx: `${cxPercentage}%`,
      cy: `${cyPercentage}%`,
    })
  }, [cursor])

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 300 100"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(event) => setCursor({ x: event.clientX, y: event.clientY })}
      className={cn("footer-hover-svg", className)}
    >
      <defs>
        <linearGradient id="footerTextGradient" gradientUnits="userSpaceOnUse" cx="50%" cy="50%" r="30%">
          {hovered ? (
            <>
              <stop offset="0%" stopColor="#FFADA0" />
              <stop offset="35%" stopColor="#FF5860" />
              <stop offset="65%" stopColor="#DE224D" />
              <stop offset="100%" stopColor="#90173A" />
            </>
          ) : null}
        </linearGradient>

        <motion.radialGradient
          id="footerRevealMask"
          gradientUnits="userSpaceOnUse"
          r="22%"
          initial={{ cx: "50%", cy: "50%" }}
          animate={maskPosition}
          transition={{ duration: duration ?? 0.18, ease: "easeOut" }}
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </motion.radialGradient>

        <mask id="footerTextMask">
          <rect x="0" y="0" width="100%" height="100%" fill="url(#footerRevealMask)" />
        </mask>
      </defs>

      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        strokeWidth="0.35"
        className="footer-hover-base"
        style={{ opacity: hovered ? 0.7 : 1 }}
      >
        {text}
      </text>
      <motion.text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        strokeWidth="0.35"
        className="footer-hover-outline"
        initial={{ strokeDashoffset: 1000, strokeDasharray: 1000 }}
        animate={{ strokeDashoffset: 0, strokeDasharray: 1000 }}
        transition={{ duration: 4, ease: "easeInOut" }}
      >
        {text}
      </motion.text>
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        stroke="url(#footerTextGradient)"
        strokeWidth="0.35"
        mask="url(#footerTextMask)"
        className="footer-hover-gradient"
      >
        {text}
      </text>
    </svg>
  )
}

export default function HoverFooter() {
  const footerLinks = [
      {
        title: "Helpful Links",
        links: [
          { label: "Services", href: "/services" },
          { label: "Docs", href: "/docs" },
          { label: "Blog", href: "/blog" },
          { label: "About", href: "/#about" },
          { label: "How We Work", href: "/#how-we-work" },
        ],
      },
    ]

  const contactInfo = [
    {
      icon: <Mail size={18} />,
      text: "ai.dotgen@gmail.com",
      href: "mailto:ai.dotgen@gmail.com",
    },
  ]

  const socialLinks = [
    { icon: <Instagram size={18} />, label: "Instagram", href: "https://www.instagram.com/dotgen.ai/" },
    { icon: <Linkedin size={18} />, label: "LinkedIn", href: "https://www.linkedin.com/in/dotgen/" },
  ]

  return (
    <footer className="site-footer">
      <div className="footer-bg-layer" aria-hidden="true">
        <Grainient
          color1="#482323"
          color2="#130606"
          color3="#7a1a1a"
          timeSpeed={1.65}
          colorBalance={-0.02}
          warpStrength={1}
          warpFrequency={5}
          warpSpeed={2}
          warpAmplitude={50}
          blendAngle={0}
          blendSoftness={0.13}
          rotationAmount={500}
          noiseScale={2}
          grainAmount={0.1}
          grainScale={2}
          grainAnimated={false}
          contrast={1.5}
          gamma={1}
          saturation={1}
          centerX={0}
          centerY={0}
          zoom={0.9}
        />
      </div>
      <div className="site-footer-inner">
        <div className="site-footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-brand-link" aria-label="Dotgen home">
              <img src="/logo%20white.png" alt="Dotgen logo" className="footer-logo" />
            </Link>
            <p className="footer-tagline">
              We design and build focused digital products, AI systems, and automation that move businesses forward.
            </p>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="footer-heading">{section.title}</h3>
              <ul className="footer-links">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      className="footer-link"
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="footer-heading">Contact</h3>
            <ul className="footer-contact-list">
              {contactInfo.map((item) => (
                <li key={item.text} className="footer-contact-item">
                  {item.icon}
                  <a href={item.href} className="footer-contact-link">
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
            <div className="footer-discuss-wrap">
              <LiquidMetalButton label="Discuss Project" />
            </div>
          </div>
        </div>

        <hr className="site-footer-divider" />

        <div className="site-footer-bottom">
          <div className="footer-socials">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                className="footer-social-link"
              >
                {item.icon}
              </a>
            ))}
          </div>

          <p className="footer-copyright">&copy; {new Date().getFullYear()} Dotgen. All rights reserved.</p>
        </div>

        <div className="footer-hover-wrap">
          <TextHoverEffect text="DOTGEN" className="footer-hover-text" />
        </div>
      </div>
    </footer>
  )
}
