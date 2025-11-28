import { Button } from "antd";
import Link from "next/link";

import styles from "./schedule.module.scss";

type ScheduleProps = {};

export function Schedule({}: ScheduleProps) {
  return (
    <section id="mit" className={`container ${styles.container}`}>
      <div>
        <p>
          Acompanhe as assembleias
        </p>
      </div>
      <Button size="large" className={styles.scheduleAction}>
        <Link href={process.env.NEXT_PUBLIC_AUTOATENDIMETO_URL ?? "#"} className={styles.link}>ACESSAR AGORA</Link>
      </Button>
    </section>
  );
}
