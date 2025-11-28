import { COMPONENTS } from "@/components";
import { faq } from "@/constants/perguntas-frequentes";

import styles from "../page.module.scss";

export default function FAQ() {
  return (
    <main className={styles.main}>
      <div className={styles.faq}>
        {faq.map(({ key, props }, idx) => {
          const CurrentComponent = COMPONENTS[key] as (
            prop: typeof props
          ) => JSX.Element;

          return <CurrentComponent key={idx} {...(props as Record<string, any>)} />;
        })}
      </div>
    </main>
  );
}
