import {
  BookOpen,
  Boxes,
  Code2,
  Fingerprint,
  Home,
  Layers3,
  Rocket,
} from "lucide-react"

const overviewCards = [
  {
    icon: <Rocket size={18} />,
    title: "Quickstarts & Tutorials",
    description:
      "Start with the core setup, project flow, and the fastest path to shipping a first version with Dotgen.",
  },
  {
    icon: <Boxes size={18} />,
    title: "Systems & Components",
    description:
      "Understand the building blocks we use across websites, AI flows, automation, and product delivery.",
  },
  {
    icon: <Fingerprint size={18} />,
    title: "Security & Reliability",
    description:
      "Review how we approach access, handoffs, uptime, and practical deployment decisions from day one.",
  },
  {
    icon: <Code2 size={18} />,
    title: "API Reference",
    description:
      "A clear place for future implementation docs, integration notes, endpoints, and technical references.",
  },
]

const frontendDocs = [
  {
    title: "Website Delivery",
    description: "How we scope, design, build, and hand over high-performance web experiences.",
  },
  {
    title: "AI Assistants",
    description: "How we structure chatbot workflows, prompts, fallback logic, and support handoff.",
  },
  {
    title: "Automation Systems",
    description: "Messaging, triggers, integrations, and process orchestration across business tools.",
  },
  {
    title: "Deployment",
    description: "From launch readiness to iteration cycles, maintenance planning, and version updates.",
  },
]

export default function DocsPage() {
  return (
    <main className="page docs-page">
      <section className="docs-shell">
        <aside className="docs-sidebar" aria-label="Documentation navigation">
          <div className="docs-sidebar-group">
            <a className="docs-sidebar-link is-active" href="#docs-top">
              <Home size={15} />
              <span>Home</span>
            </a>
            <a className="docs-sidebar-link" href="#getting-started">
              <Rocket size={15} />
              <span>Getting started</span>
            </a>
            <a className="docs-sidebar-link" href="#guides">
              <BookOpen size={15} />
              <span>Guides</span>
            </a>
            <a className="docs-sidebar-link" href="#components">
              <Layers3 size={15} />
              <span>UI Components</span>
            </a>
            <a className="docs-sidebar-link" href="#api-reference">
              <Code2 size={15} />
              <span>API Reference</span>
            </a>
          </div>
        </aside>

        <section className="docs-content" id="docs-top">
          <div className="docs-hero">
            <p className="docs-kicker" id="getting-started">Get setup</p>
            <h1 className="docs-title">Introducing the Dotgen documentation</h1>
            <p className="docs-intro">
              Find the guides, references, and implementation notes you need to understand how
              Dotgen builds websites, automation systems, and AI-powered products.
            </p>
          </div>

          <div className="docs-overview-grid" id="guides">
            {overviewCards.map((card) => (
              <article key={card.title} className="docs-overview-card">
                <div className="docs-overview-icon">{card.icon}</div>
                <h2>{card.title}</h2>
                <p>{card.description}</p>
              </article>
            ))}
          </div>

          <section className="docs-frameworks" id="components">
            <h2 className="docs-section-title">Explore the docs by topic</h2>
            <p className="docs-section-copy">
              The documentation is still growing, so this page focuses on the practical areas teams
              usually need first when evaluating or working with Dotgen.
            </p>

            <div className="docs-framework-grid">
              {frontendDocs.map((item) => (
                <article key={item.title} className="docs-framework-item">
                  <div className="docs-framework-mark" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-detail-block" id="introduction">
            <div className="docs-detail-copy">
              <p className="docs-detail-label">Introduction</p>
              <h2 className="docs-section-title">Documentation that matches how we actually work</h2>
              <p className="docs-section-copy">
                We are keeping this docs space practical. Instead of overloading it with abstract
                language, it will focus on how projects get scoped, how systems are designed, and
                how teams can understand what happens after launch.
              </p>
            </div>
            <div className="docs-detail-panel">
              <div className="docs-note-card" id="workflows">
                <p className="docs-note-title">What you can expect here</p>
                <ul className="docs-note-list">
                  <li>Clear onboarding notes for websites, bots, and automation systems</li>
                  <li>Guides that explain implementation decisions in plain language</li>
                  <li>Reference sections for integrations, deployment, and future APIs</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="docs-bottom-grid" id="api-reference">
            <article className="docs-bottom-card" id="delivery">
              <p className="docs-detail-label">Delivery standards</p>
              <h3>Built for real handoff</h3>
              <p>
                We document projects so teams can maintain them later. That means structure,
                decision records, and enough clarity for someone else to continue the work.
              </p>
            </article>
            <article className="docs-bottom-card" id="security">
              <p className="docs-detail-label">Security</p>
              <h3>Practical, not performative</h3>
              <p>
                We care about sensible defaults, controlled access, and production readiness. This
                area will expand with project-specific security notes and operational guidance.
              </p>
            </article>
            <article className="docs-bottom-card" id="frontend-api">
              <p className="docs-detail-label">Frontend API</p>
              <h3>Future reference area</h3>
              <p>
                This section is reserved for frontend integration patterns, shared components,
                implementation notes, and page-level behaviors.
              </p>
            </article>
            <article className="docs-bottom-card" id="backend-api">
              <p className="docs-detail-label">Backend API</p>
              <h3>Backend and automations</h3>
              <p>
                Planned for endpoint documentation, workflow triggers, webhook handling, and
                integration notes across the systems we deliver.
              </p>
            </article>
          </section>
        </section>
      </section>
    </main>
  )
}
