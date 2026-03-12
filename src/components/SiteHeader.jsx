import { useState } from "react"
import { ChevronDown, Menu, X } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { navServices } from "../site-data"

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSection, setMobileSection] = useState("")
  const [dropdownsDisabled, setDropdownsDisabled] = useState(false)
  const navigate = useNavigate()

  const toggleMobileSection = (name) => {
    setMobileSection((prev) => (prev === name ? "" : name))
  }

  const closeMobile = () => {
    setMobileOpen(false)
    setMobileSection("")
  }

  const goToServices = () => {
    setDropdownsDisabled(true)
    document.activeElement?.blur?.()
    closeMobile()
    window.setTimeout(() => {
      navigate("/services")
      window.setTimeout(() => {
        setDropdownsDisabled(false)
      }, 240)
    }, 40)
  }

  const goToDocs = () => {
    setDropdownsDisabled(true)
    document.activeElement?.blur?.()
    closeMobile()
    window.setTimeout(() => {
      navigate("/docs")
      window.setTimeout(() => {
        setDropdownsDisabled(false)
      }, 240)
    }, 40)
  }

  const goToBlog = () => {
    setDropdownsDisabled(true)
    document.activeElement?.blur?.()
    closeMobile()
    window.setTimeout(() => {
      navigate("/blog")
      window.setTimeout(() => {
        setDropdownsDisabled(false)
      }, 240)
    }, 40)
  }

  return (
    <>
      <header className={`site-nav${dropdownsDisabled ? " dropdowns-disabled" : ""}`}>
        <div className="nav-left">
          <Link to="/" className="brand-link" aria-label="Dotgen home">
            <img src="/DotGen%20Logo%20wtih%20text%20white.png" alt="Dotgen logo" className="brand-logo" />
          </Link>
        </div>

        <nav className="nav-center desktop-nav" aria-label="Primary">
          <div className="nav-item has-dropdown">
            <button className="nav-link" type="button">
              Services <ChevronDown className="nav-arrow-icon" size={14} />
            </button>
            <div className="dropdown-panel services-panel">
              <div className="services-grid">
                {navServices.map((service) => (
                  <article key={service.title} className="service-card">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </article>
                ))}
              </div>
              <div className="services-footer">
                <button className="know-more-btn" type="button" onClick={goToServices}>
                  Know more
                </button>
              </div>
            </div>
          </div>

          <div className="nav-item has-dropdown">
            <button className="nav-link" type="button">
              Resources <ChevronDown className="nav-arrow-icon" size={14} />
            </button>
            <div className="dropdown-panel resources-panel">
              <button className="resource-link" type="button" onClick={goToDocs}>
                Docs
              </button>
              <button className="resource-link" type="button" onClick={goToBlog}>
                Blog
              </button>
            </div>
          </div>

          <a className="nav-link" href="/#about">
            About
          </a>
        </nav>

        <div className="nav-right desktop-actions">
          <button className="discuss-btn" type="button">
            Discuss Project
          </button>
        </div>

        <div className="mobile-actions">
          <button
            className="icon-btn"
            type="button"
            aria-label="Menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={16} />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="overlay" onClick={closeMobile} role="presentation">
          <aside className="mobile-sheet" onClick={(event) => event.stopPropagation()}>
            <div className="mobile-sheet-top">
              <Link to="/" className="brand-link" aria-label="Dotgen home" onClick={closeMobile}>
                <img src="/DotGen%20Logo%20wtih%20text%20white.png" alt="Dotgen logo" className="brand-logo mobile-logo" />
              </Link>
              <button className="icon-btn" type="button" onClick={closeMobile} aria-label="Close menu">
                <X size={16} />
              </button>
            </div>

            <button className="mobile-link with-arrow" type="button" onClick={() => toggleMobileSection("services")}>
              Services <ChevronDown size={14} className={mobileSection === "services" ? "rotate" : ""} />
            </button>
            {mobileSection === "services" && (
              <div className="mobile-sublist">
                {navServices.map((service) => (
                  <button key={service.title} className="mobile-subitem" type="button">
                    {service.title}
                  </button>
                ))}
                <button className="know-more-btn" type="button" onClick={goToServices}>
                  Know more
                </button>
              </div>
            )}

            <button className="mobile-link with-arrow" type="button" onClick={() => toggleMobileSection("resources")}>
              Resources <ChevronDown size={14} className={mobileSection === "resources" ? "rotate" : ""} />
            </button>
            {mobileSection === "resources" && (
              <div className="mobile-sublist">
                <button className="mobile-subitem" type="button" onClick={goToDocs}>Docs</button>
                <button className="mobile-subitem" type="button" onClick={goToBlog}>Blog</button>
              </div>
            )}

            <a className="mobile-link" href="/#about" onClick={closeMobile}>About</a>

            <button className="discuss-btn mobile-discuss" type="button">
              Discuss Project
            </button>
          </aside>
        </div>
      )}
    </>
  )
}
