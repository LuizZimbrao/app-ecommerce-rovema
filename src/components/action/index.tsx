import Link from 'next/link';
import { Button } from 'antd';

import styles from './action.module.scss';

type ActionProps = {
  title?: string;
  link: {
    label: string;
    href: string;
  };
};

export function Action({ title, link: { label, href } }: ActionProps) {
  return (
    <div className={`container ${styles.container}`}>
      {title && <h2>{title}</h2>}
      <Button type="primary" size="large" className={styles.action}>
        <Link href={href}>{label}</Link>
      </Button>
    </div>
  );
}
