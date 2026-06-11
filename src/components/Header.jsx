import React, { useState } from 'react'
import styles from './Header.module.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev)
  }

  return (
    <header className={styles.header}>
      <div className={styles.logo}>Explore Everything</div>

      <nav>
        <ul className={`${styles.navList} ${menuOpen ? styles.show : ''}`}>
          <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
          <li><a href="#packages" onClick={() => setMenuOpen(false)}>Packages</a></li>
          <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
          <li><a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
        </ul>
      </nav>

      <div className={styles.menuToggle} onClick={toggleMenu}>
        ☰
      </div>
    </header>
  )
}

export default Header
