import { useId } from "react"

function AnimatedChip({ children }) {
  const id = useId()

  return (
    <span className="a-chip" data-chip-id={id}>
      <span className="a-chip-text">{children}</span>
    </span>
  )
}

export { AnimatedChip }
