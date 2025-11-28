import React, { useMemo, useState } from 'react'
import './KLUHome.css'

const DEPARTMENTS = [
  {
    id: 'cse',
    name: 'Computer Science & Engineering',
    tagline: 'Software systems, algorithms and AI',
    description:
      'Focuses on software engineering, algorithms, machine learning and system design. Strong placement record and active student projects.',
    courses: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Systems',
      'Computer Networks',
      'Machine Learning',
    ],
    faculty: [
      { name: 'Dr. Arjun Rao', title: 'Head of Dept', email: 'arjun.rao@klu.edu' },
      { name: 'Prof. Meera Patel', title: 'Professor', email: 'meera.patel@klu.edu' },
      { name: 'Dr. Sana Iyer', title: 'Assistant Prof', email: 'sana.iyer@klu.edu' },
    ],
  },
  {
    id: 'ece',
    name: 'Electronics & Communication',
    tagline: 'Embedded systems, VLSI and signal processing',
    description:
      'Covers analog/digital electronics, embedded systems and communications engineering with hands-on labs and industry collaborations.',
    courses: ['Digital Circuits', 'Signals & Systems', 'Microprocessors', 'VLSI'],
    faculty: [
      { name: 'Dr. Ramesh Kumar', title: 'Professor', email: 'ramesh.kumar@klu.edu' },
      { name: 'Prof. Latha Menon', title: 'Associate Prof', email: 'latha.menon@klu.edu' },
    ],
  },
  {
    id: 'mech',
    name: 'Mechanical Engineering',
    tagline: 'Thermal, design and manufacturing',
    description:
      'Strong emphasis on design, manufacturing processes and thermo-fluids. Good project labs and internship opportunities.',
    courses: ['Thermodynamics', 'Mechanics', 'CAD/CAM', 'Manufacturing Processes'],
    faculty: [
      { name: 'Dr. K. Subramanian', title: 'Professor', email: 'subramanian@klu.edu' },
      { name: 'Prof. Anjali Rao', title: 'Assistant Prof', email: 'anjali.rao@klu.edu' },
    ],
  },
]

export default function KLUHome() {
  const [query, setQuery] = useState('')
  const [activeDept, setActiveDept] = useState(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return DEPARTMENTS
    return DEPARTMENTS.filter((d) => {
      return (
        d.name.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.courses.some((c) => c.toLowerCase().includes(q)) ||
        d.faculty.some((f) => f.name.toLowerCase().includes(q))
      )
    })
  }, [query])

  function toggle(deptId) {
    setActiveDept((prev) => (prev === deptId ? null : deptId))
  }

  return (
    <div className="klu-root">
      <header className="klu-hero">
        <div className="klu-hero-inner">
          <img src="/vite.svg" className="klu-logo" alt="KLU logo" />
          <div>
            <h1>K L University</h1>
            <p className="klu-lead">Explore departments, courses and faculty — sample information only</p>
          </div>
        </div>
      </header>

      <section className="klu-controls">
        <input
          aria-label="Search departments, courses or faculty"
          placeholder="Search departments, courses or faculty"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="klu-controls-meta">{filtered.length} department(s) found</div>
      </section>

      <main className="klu-content">
        {filtered.map((dept) => (
          <article key={dept.id} className="klu-card">
            <div className="klu-card-head">
              <div>
                <h2>{dept.name}</h2>
                <div className="klu-tagline">{dept.tagline}</div>
              </div>
              <div className="klu-actions">
                <button onClick={() => toggle(dept.id)} aria-expanded={activeDept === dept.id}>
                  {activeDept === dept.id ? 'Hide' : 'View'} details
                </button>
              </div>
            </div>

            {activeDept === dept.id && (
              <div className="klu-card-body">
                <p className="klu-desc">{dept.description}</p>

                <div className="klu-grids">
                  <div className="klu-col">
                    <h3>Courses</h3>
                    <ul>
                      {dept.courses.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="klu-col">
                    <h3>Faculty</h3>
                    <ul>
                      {dept.faculty.map((f) => (
                        <li key={f.name}>
                          <strong>{f.name}</strong>
                          <div className="klu-fac-small">{f.title} • {f.email}</div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </article>
        ))}

        {filtered.length === 0 && (
          <div className="klu-empty">No departments matched — try a different search.</div>
        )}
      </main>

      <footer className="klu-footer">© K L University — sample page</footer>
    </div>
  )
}
