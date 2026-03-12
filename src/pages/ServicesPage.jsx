import { useEffect, useRef, useState } from "react"
import HoverFooter from "../components/ui/hover-footer"
import { GlowingEffect } from "../components/ui/glowing-effect"
import GradualBlur from "../components/ui/gradual-blur"
import { serviceDetails } from "../site-data"

export default function ServicesPage() {
  const footerRef = useRef(null)
  const [showViewportBlur, setShowViewportBlur] = useState(true)

  useEffect(() => {
    if (!footerRef.current) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowViewportBlur(!entry.isIntersecting)
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px -12% 0px",
      }
    )

    observer.observe(footerRef.current)

    return () => observer.disconnect()
  }, [])

  return (
    <main className="page services-page">
      <section className="services-hero">
        <div className="services-shell">
          <p className="services-kicker">What We Build</p>
          <h1 className="services-title">Our Services</h1>
          <p className="services-intro">
            From websites to AI-powered automation, we build the digital infrastructure your
            business needs to operate efficiently and scale confidently.
          </p>
        </div>
      </section>

      <section className="services-detail-section" aria-label="Dotgen services">
        <div className="services-shell services-detail-grid">
          {serviceDetails.map((service, index) => (
            <article
              key={service.title}
              className={`service-detail-card-shell${service.title === "Custom Automation & AI" ? " service-detail-card-shell-wide" : ""}`}
            >
              <div className="service-detail-card">
                <GlowingEffect
                  spread={30}
                  glow
                  disabled={false}
                  proximity={96}
                  inactiveZone={0.18}
                  borderWidth={1.5}
                  movementDuration={0.8}
                  className="service-detail-glow"
                />
                <div className="service-detail-content">
                  <div className="service-detail-top">
                    <span className="service-detail-index">{String(index + 1).padStart(2, "0")}</span>
                    <h2 className="service-detail-title">{service.title}</h2>
                  </div>
                  <div className="service-detail-body">
                    <p className="service-detail-description">{service.description}</p>
                    <div className="service-detail-block">
                      <p className="service-detail-label">Use case</p>
                      <p className="service-detail-copy">{service.useCase}</p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {showViewportBlur && (
        <GradualBlur
          target="page"
          position="bottom"
          height="10rem"
          strength={3.2}
          divCount={7}
          curve="bezier"
          exponential
          opacity={1}
          className="services-viewport-blur"
        />
      )}

      <div ref={footerRef}>
        <HoverFooter />
      </div>
    </main>
  )
}
