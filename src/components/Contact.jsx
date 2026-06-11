import React, { useState } from 'react'
import styles from './Contact.module.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    option: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Message sent!')
  }

  return (
    <section id="contact" className={styles.section}>
      <h2>Contact Us</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
        />
        <button type="submit">Send Message</button>

        <div className={styles.optionBox}>
          <p>Select Option:</p>
          {['A', 'B', 'C', 'D'].map((opt) => (
            <label key={opt}>
              <input
                type="radio"
                name="option"
                value={opt}
                checked={formData.option === opt}
                onChange={handleChange}
              />
              {' '}{opt}
            </label>
          ))}
        </div>
      </form>
    </section>
  )
}

export default Contact
