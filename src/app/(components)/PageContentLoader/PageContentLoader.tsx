import React from 'react'
import { RotatingLoader } from '../index'
import styles from './PageContentLoader.module.scss'

function PageContentLoader() {
  return (
    <div className={styles.center}>
        <RotatingLoader height='55' width='55'/>
    </div>
  )
}

export default PageContentLoader