import React from "react"

export function ShinyButton({ children, onClick, className = "" }) {
  return (
    <button className={`shiny-cta ${className}`} onClick={onClick} type="button">
      <span>{children}</span>
    </button>
  )
}

