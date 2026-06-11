import React from 'react'
import styles from './Services.module.css'

const services = ['Hotel Booking', 'Flight Booking', 'Travel Guide']

function Services() {
  return (
    <section id="services" className={styles.section}>
      <h2>Our Services</h2>
      <div className={styles.services}>
        {services.map((service) => (
          <div key={service} className={styles.serviceBox}>
            {service}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services
