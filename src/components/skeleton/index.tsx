import { CSSProperties } from "react"

import styles from "./skeleton.module.scss"

type SkeletonProps = {
  width: CSSProperties["width"]
  height: CSSProperties["height"]
}

export function Skeleton({ width, height }: SkeletonProps) {
  return (
    <div className={styles.skeleton} style={{ width, height }}></div>
  )
}