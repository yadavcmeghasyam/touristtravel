import React from 'react'
import styles from './Projects.module.css'

const projects = [
  {
    title: 'Tourist Places Website',
    desc: 'Created using HTML & CSS with multiple pages and styling.',
  },
  {
    title: 'Personal Portfolio',
    desc: 'Designed a responsive portfolio website to showcase skills.',
  },
  {
    title: 'Mini JavaScript Project',
    desc: 'Basic interactive webpage using JavaScript functions.',
  },
]

function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <h2>My Projects</h2>
      <div className={styles.cardRow}>
        {projects.map((project) => (
          <div key={project.title} className={styles.card}>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
