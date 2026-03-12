import { ArrowRight, Clock3, FileText, PenSquare, Sparkles } from "lucide-react"
import HoverFooter from "../components/ui/hover-footer"
import ColorBends from "../components/ui/color-bends"

const featuredTopics = [
  {
    title: "What this blog is for",
    description:
      "This is where we will publish practical notes on AI systems, product execution, website strategy, and automation design.",
    icon: <PenSquare size={18} />,
  },
  {
    title: "What you can expect",
    description:
      "Clear posts, implementation thinking, case-based learnings, and insights that help teams understand how modern digital systems actually get built.",
    icon: <FileText size={18} />,
  },
  {
    title: "What comes next",
    description:
      "As we publish more, this page will grow into a structured archive for technical articles, product essays, and launch notes.",
    icon: <Sparkles size={18} />,
  },
]

const upcomingPosts = [
  "How AI chatbots should be designed for real business workflows",
  "What a high-conversion company website actually needs",
  "Automation systems that reduce response time without losing control",
  "Why launch readiness matters more than flashy demos",
]

export default function BlogPage() {
  return (
    <main className="page blog-page">
      <section className="blog-hero">
        <div className="blog-bg-wrap" aria-hidden="true">
          <ColorBends
            colors={["#ff5c7a", "#8a5cff", "#00ffd1"]}
            rotation={0}
            speed={0.2}
            scale={1}
            frequency={1}
            warpStrength={1}
            mouseInfluence={1}
            parallax={0.5}
            noise={0.1}
            transparent
            autoRotate={0}
          />
        </div>
        <div className="blog-hero-overlay" aria-hidden="true" />

        <div className="blog-shell">
          <div className="blog-hero-copy">
            <p className="blog-kicker">Journal</p>
            <h1 className="blog-title">Ideas, systems, and practical notes from Dotgen</h1>
            <p className="blog-intro">
              This page is the future home for our blog. We will use it to publish thoughtful,
              useful writing on AI products, automation systems, digital infrastructure, and how
              modern teams can build with more clarity.
            </p>
            <div className="blog-meta">
              <span><Clock3 size={15} /> New articles coming soon</span>
              <span><ArrowRight size={15} /> Built for readers, operators, and founders</span>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-content-section">
        <div className="blog-shell">
          <div className="blog-grid">
            {featuredTopics.map((topic) => (
              <article key={topic.title} className="blog-card">
                <div className="blog-card-icon">{topic.icon}</div>
                <h2>{topic.title}</h2>
                <p>{topic.description}</p>
              </article>
            ))}
          </div>

          <section className="blog-coming-soon">
            <div className="blog-coming-left">
              <p className="blog-section-label">Coming soon</p>
              <h2 className="blog-section-title">Planned writing areas</h2>
              <p className="blog-section-copy">
                We do not want this page to feel empty, but we also do not want to fill it with low
                quality placeholder posts. So for now, this section makes the direction clear while
                leaving space for real writing as it is published.
              </p>
            </div>
            <div className="blog-coming-right">
              <div className="blog-list-card">
                {upcomingPosts.map((post) => (
                  <div key={post} className="blog-list-item">
                    <span className="blog-list-dot" />
                    <p>{post}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>

      <HoverFooter />
    </main>
  )
}
