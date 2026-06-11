import React from 'react'
import styles from './Packages.module.css'

const packages = [
  {
    id: 1,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL0n9MMasF12MNLZYReFIpu1mAgJZDGfhWGQ&s',
    title: 'Beach Tour',
    description: 'Enjoy the sunny beaches and relaxing vibes.',
  },
  {
    id: 2,
    image: 'https://trisoj.com/travel-guide/wp-content/uploads/2023/08/Kullu-Manali.jpg',
    title: 'Mountain Tour',
    description: 'Experience breathtaking mountain views.',
  },
  {
    id: 3,
    image: 'https://www.swantour.com/blogs/wp-content/uploads/2018/02/Golconda-Fort-Hyderabad.jpg',
    title: 'City Tour',
    description: 'Explore famous cities around the world.',
  },
]

function Packages() {
  return (
    <section id="packages" className={styles.section}>
      <h2>Our Packages</h2>
      <div className={styles.cardContainer}>
        {packages.map((pkg) => (
          <div key={pkg.id} className={styles.card}>
            <img src={pkg.image} alt={pkg.title} />
            <h3>{pkg.title}</h3>
            <p>{pkg.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Packages
