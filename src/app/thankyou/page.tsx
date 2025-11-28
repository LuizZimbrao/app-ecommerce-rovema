"use client";
import { THANKYOU_PAGE_COMPONENTS } from "@/components";
import { thankyou } from "@/constants/thankyou";
import styles from "../page.module.scss";

export default function AreaDoCliente() {
  return (
    <main className={styles.main}>
      {thankyou.map(({ key }) => {
        const CurrentComponent = THANKYOU_PAGE_COMPONENTS[key] as () => JSX.Element;

        return <CurrentComponent key={key} />;
      })}
    </main>
  );
}
