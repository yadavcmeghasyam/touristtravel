import React from 'react'
import styles from './PortfolioNav.module.css'

function PortfolioNav() {
  return (
    <nav className={styles.nav}>
      <a href="#home">Home</a>
      <a href="#skills">Skills</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
  )
}

export default PortfolioNav
