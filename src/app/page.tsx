"use client";
import { COMPONENTS } from "@/components";
import { home } from "@/constants/home";

import styles from "./page.module.scss";

export default function Home() {
  return (
    <main className={styles.main}>
      {home.map(({ key, props }, idx) => {
        const CurrentComponent = COMPONENTS[key] as (
          prop: typeof props
        ) => JSX.Element;
        return <CurrentComponent key={idx} {...(props as Record<string, any>)} />;
      })}
    </main>
  );
}
