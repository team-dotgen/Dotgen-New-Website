import { ShinyButton } from "../components/ui/shiny-button"
import { GlowCard } from "../components/ui/spotlight-card"
import { AnimatedChip } from "../components/ui/animated-chip"
import FlowingMenu from "../components/ui/flowing-menu"
import GradientText from "../components/ui/gradient-text"
import HoverFooter from "../components/ui/hover-footer"
import { workSteps } from "../site-data"

export default function HomePage() {
  return (
    <main className="page">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-line">Turning Ideas into Powerful</span>
            <span className="hero-line">Digital Products</span>
          </h1>
          <p className="hero-subtitle">
            We partner with forward-thinking brands to build exceptional websites,
            intelligent AI solutions, and chatbots that scale with your ambitions.
          </p>
          <div className="hero-button-wrap">
            <ShinyButton>Explore</ShinyButton>
          </div>

          <section className="dotgen-flow" aria-label="Dotgen service flow">
            <div className="flow-canvas-wrap">
              <svg
                className="flow-lines"
                viewBox="0 0 1200 380"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path id="in-1" className="flow-path in-1" d="M180 48 C 330 48, 430 132, 590 190" />
                <path id="in-2" className="flow-path in-2" d="M180 108 C 330 108, 430 150, 590 190" />
                <path id="in-3" className="flow-path in-3" d="M180 190 C 330 190, 430 190, 590 190" />
                <path id="in-4" className="flow-path in-4" d="M180 272 C 330 272, 430 230, 590 190" />
                <path id="in-5" className="flow-path in-5" d="M180 332 C 330 332, 430 248, 590 190" />

                <path id="out-1" className="flow-path out-1" d="M610 190 C 770 132, 870 48, 1020 48" />
                <path id="out-2" className="flow-path out-2" d="M610 190 C 770 150, 870 108, 1020 108" />
                <path id="out-3" className="flow-path out-3" d="M610 190 C 770 190, 870 190, 1020 190" />
                <path id="out-4" className="flow-path out-4" d="M610 190 C 770 230, 870 272, 1020 272" />
                <path id="out-5" className="flow-path out-5" d="M610 190 C 770 248, 870 332, 1020 332" />

                <g className="flow-particles">
                  <circle r="4" className="flow-dot in"><animateMotion dur="3.8s" begin="0s" repeatCount="indefinite"><mpath href="#in-1" /></animateMotion></circle>
                  <circle r="4" className="flow-dot in"><animateMotion dur="3.8s" begin="0.25s" repeatCount="indefinite"><mpath href="#in-2" /></animateMotion></circle>
                  <circle r="4" className="flow-dot in"><animateMotion dur="3.8s" begin="0.5s" repeatCount="indefinite"><mpath href="#in-3" /></animateMotion></circle>
                  <circle r="4" className="flow-dot in"><animateMotion dur="3.8s" begin="0.75s" repeatCount="indefinite"><mpath href="#in-4" /></animateMotion></circle>
                  <circle r="4" className="flow-dot in"><animateMotion dur="3.8s" begin="1s" repeatCount="indefinite"><mpath href="#in-5" /></animateMotion></circle>
                  <circle r="4" className="flow-dot out"><animateMotion dur="3.8s" begin="0.15s" repeatCount="indefinite"><mpath href="#out-1" /></animateMotion></circle>
                  <circle r="4" className="flow-dot out"><animateMotion dur="3.8s" begin="0.4s" repeatCount="indefinite"><mpath href="#out-2" /></animateMotion></circle>
                  <circle r="4" className="flow-dot out"><animateMotion dur="3.8s" begin="0.65s" repeatCount="indefinite"><mpath href="#out-3" /></animateMotion></circle>
                  <circle r="4" className="flow-dot out"><animateMotion dur="3.8s" begin="0.9s" repeatCount="indefinite"><mpath href="#out-4" /></animateMotion></circle>
                  <circle r="4" className="flow-dot out"><animateMotion dur="3.8s" begin="1.15s" repeatCount="indefinite"><mpath href="#out-5" /></animateMotion></circle>
                </g>
              </svg>

              <div className="people-column left">
                <div className="person-node"><span className="person-icon" /></div>
                <div className="person-node"><span className="person-icon" /></div>
                <div className="person-node"><span className="person-icon" /></div>
                <div className="person-node"><span className="person-icon" /></div>
                <div className="person-node"><span className="person-icon" /></div>
                <p className="clients-label">Clients</p>
              </div>

              <div className="dotgen-node">
                <img src="/logo%20white.png" alt="Dotgen white logo" className="dotgen-base-logo" loading="eager" decoding="sync" />
                <img src="/Logo%20gradient.png" alt="Dotgen gradient logo" className="dotgen-hover-logo" loading="eager" decoding="sync" />
              </div>

              <div className="people-column right">
                <div className="person-node"><span className="person-icon" /></div>
                <div className="person-node"><span className="person-icon" /></div>
                <div className="person-node"><span className="person-icon" /></div>
                <div className="person-node"><span className="person-icon" /></div>
                <div className="person-node"><span className="person-icon" /></div>
                <p className="clients-label">Clients</p>
              </div>
            </div>
          </section>
        </div>
      </section>

      <section id="about" className="about-section" aria-label="About Dotgen">
        <div className="about-inner">
          <div className="about-left">
            <h2 className="about-title">About</h2>
            <p className="about-copy">
              We started Dotgen with a simple idea: businesses need tech partners who get what
              they're trying to do, not just how to code it.
            </p>
            <p className="about-copy">
              Our team has worked with startups, small businesses, and established companies.
              We've seen what works and what doesn't. What matters most? Building things that keep
              working after launch day.
            </p>
            <p className="about-copy">
              We're not about flashy demos or overpromising. We'd rather understand your challenge,
              build something practical, and make sure it scales when you need it to.
            </p>
            <div className="about-chips" aria-label="Dotgen principles">
              <AnimatedChip>Make it work first</AnimatedChip>
              <AnimatedChip>Keep it simple</AnimatedChip>
              <AnimatedChip>We're in it together</AnimatedChip>
            </div>
          </div>

          <div className="about-right">
            <GlowCard className="about-image-slot" glowColor="blue" customSize>
              <img src="/team%20image.png" alt="Dotgen team" className="about-image" />
            </GlowCard>
          </div>
        </div>
      </section>

      <section id="how-we-work" className="work-section" aria-label="How Dotgen works">
        <div className="work-inner">
          <div className="work-left">
            <div className="work-section-head">
              <p className="work-kicker">Process</p>
              <h2 className="work-title">
                <GradientText
                  colors={["#FFADA0", "#FF5860", "#DE224D", "#90173A"]}
                  animationSpeed={8}
                  showBorder={false}
                  className="work-title-gradient"
                >
                  How We Work
                </GradientText>
              </h2>
            </div>

            <div className="work-menu-area">
              <FlowingMenu
                items={workSteps}
                speed={15}
                textColor="#111111"
                bgColor="#ffffff"
                marqueeBgColor="#111111"
                marqueeTextColor="#ffffff"
                borderColor="rgba(17, 17, 17, 0.08)"
              />
            </div>
          </div>

          <div className="work-right">
            <div className="work-video-placeholder" aria-label="How We Work video">
              <div className="work-video-frame">
                <img
                  className="work-video"
                  src="/How%20we%20work.gif"
                  alt="How We Work animation"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="belief-section" aria-label="What Dotgen believes">
        <div className="belief-inner">
          <h2 className="belief-title">What We Believe</h2>
          <div className="belief-image-wrap">
            <img src="/What%20we%20believe.png" alt="What We Believe" className="belief-image" />
          </div>
        </div>
      </section>

      <HoverFooter />
    </main>
  )
}
