import React from 'react'
import UserCard from './UserCard'
import KLUHome from './components/KLUHome'

import './index.css'

function App() {
  return (
    <div>
      <UserCard
        name="Siva Prasad"
        age={21}
        bio="A passionate learner who loves coding and design."
      />
      {/* Render the KLU page component below */}
      <KLUHome />
    </div>
  )
}

export default App
