import React from 'react'
import PortfolioNav from '../components/PortfolioNav'
import PortfolioHero from '../components/PortfolioHero'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import SkillTable from '../components/SkillTable'
import PortfolioContact from '../components/PortfolioContact'
import PortfolioFooter from '../components/PortfolioFooter'
import styles from './PortfolioPage.module.css'

function PortfolioPage() {
  return (
    <div className={styles.portfolioBg}>
      <PortfolioNav />
      <PortfolioHero />
      <Skills />
      <Projects />
      <SkillTable />
      <PortfolioContact />
      <PortfolioFooter />
    </div>
  )
}

export default PortfolioPage
