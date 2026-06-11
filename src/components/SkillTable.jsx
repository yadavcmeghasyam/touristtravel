import React from 'react'
import styles from './SkillTable.module.css'

const skillLevels = [
  { skill: 'HTML', level: 'Intermediate' },
  { skill: 'CSS', level: 'Intermediate' },
  { skill: 'JavaScript', level: 'Beginner' },
  { skill: 'C Programming', level: 'Intermediate' },
]

function SkillTable() {
  return (
    <section className={styles.section}>
      <h2>Skill Level</h2>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Skill</th>
            <th>Level</th>
          </tr>
        </thead>
        <tbody>
          {skillLevels.map((row) => (
            <tr key={row.skill}>
              <td>{row.skill}</td>
              <td>{row.level}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

export default SkillTable
