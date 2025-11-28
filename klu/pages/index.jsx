import React from 'react'

export default function Deprecated() {
  return (
    <div style={{padding: 24, fontFamily: 'system-ui, -apple-system, Roboto, Arial'}}>
      <h1>K L University sample — moved</h1>
      <p>
        This Next.js-style sample page has been deprecated in this repository in favor of a Vite-compatible
        component located at <code>src/components/KLUHome.jsx</code>. To preview the updated, improved KLU page
        open the app with the Vite dev server (run <code>npm run dev</code>) and the KLU component is embedded
        in the main app.
      </p>
      <p>If you still want a Next.js compatible example, copy files from <code>klu/</code> into a Next.js project root.</p>
    </div>
  )
}
