import React from 'react'
import styles from './Hero.module.css'

function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <h1>Explore The World</h1>
      <p>Discover beautiful destinations with us</p>
      <button className={styles.heroBtn}>Book Now</button>
    </section>
  )
}

export default Hero
