import React from 'react'
import styles from './Skills.module.css'

const skills = [
  { title: 'HTML', desc: 'Building structured web pages' },
  { title: 'CSS', desc: 'Designing beautiful layouts' },
  { title: 'JavaScript', desc: 'Adding basic interactivity' },
]

function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <h2>My Skills</h2>
      <div className={styles.cardRow}>
        {skills.map((skill) => (
          <div key={skill.title} className={styles.card}>
            <h3>{skill.title}</h3>
            <p>{skill.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
