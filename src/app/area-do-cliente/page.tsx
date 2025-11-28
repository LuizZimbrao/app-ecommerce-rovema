"use client";
import { COMPONENTS } from "@/components";
import { client } from "@/constants/area-do-cliente";
import styles from "../page.module.scss";

export default function AreaDoCliente() {
  return (
    <main className={styles.main}>
      {client.map(({ key, props }, idx) => {
        const CurrentComponent = COMPONENTS[key] as (
          prop: typeof props
        ) => JSX.Element;

        return <CurrentComponent key={idx} {...(props as Record<string, any>)}/>;
      })}
    </main>
  );
}
