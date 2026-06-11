import React, { useState } from 'react'
import TouristPage from './pages/TouristPage'
import PortfolioPage from './pages/PortfolioPage'
import styles from './App.module.css'

function App() {
  const [currentPage, setCurrentPage] = useState('tourist')

  return (
    <div>
      {/* Page switcher - development helper to toggle between the two sites */}
      <div className={styles.pageSwitcher}>
        <button
          className={currentPage === 'tourist' ? styles.active : ''}
          onClick={() => setCurrentPage('tourist')}
        >
          Tourist Website
        </button>
        <button
          className={currentPage === 'portfolio' ? styles.active : ''}
          onClick={() => setCurrentPage('portfolio')}
        >
          Portfolio
        </button>
      </div>

      {currentPage === 'tourist' ? <TouristPage /> : <PortfolioPage />}
    </div>
  )
}

export default App
