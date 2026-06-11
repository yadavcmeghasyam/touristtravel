import React from 'react'
import styles from './Gallery.module.css'

const images = [
  {
    id: 1,
    src: 'https://www.swantour.com/blogs/wp-content/uploads/2018/02/Golconda-Fort-Hyderabad.jpg',
    alt: 'Golconda Fort Hyderabad',
  },
  {
    id: 2,
    src: 'https://i.pinimg.com/736x/25/37/b9/2537b965c9ff10bd2187197a07ecfad8.jpg',
    alt: 'Travel destination',
  },
  {
    id: 3,
    src: 'https://cornertravelers.wordpress.com/wp-content/uploads/2017/11/the-taj-mahal-agra-win-your-day-by-visiting-best-destination-in-india-taj-mahal-agra-and-win-your-rest-time-in-the-5-top-hotels-near-it.jpg',
    alt: 'Taj Mahal Agra',
  },
  {
    id: 4,
    src: 'https://trisoj.com/travel-guide/wp-content/uploads/2023/08/Kullu-Manali.jpg',
    alt: 'Kullu Manali',
  },
]

function Gallery() {
  return (
    <section id="gallery" className={styles.section}>
      <h2>Gallery</h2>
      <div className={styles.gallery}>
        {images.map((img) => (
          <img key={img.id} src={img.src} alt={img.alt} />
        ))}
      </div>
    </section>
  )
}

export default Gallery
