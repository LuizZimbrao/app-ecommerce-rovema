'use client';
import { Button, Typography } from 'antd';
import styles from './video.module.scss';

type VideoProps = {
  title?: string;
  description?: string;
  src: string;
};

export function Video({ src, description, title }: VideoProps) {
  return (
    <section className={`container ${styles.container}`}>
      {(title || description) && (
        <div className={styles.header}>
          {title && <h2>{title}</h2>}
          {description && (
            <Button
              href={src}
              target="_blank"
              type="primary"
              size="large"
              style={{ margin: '30px 0', fontWeight: 'bold' }}
            >
              {description}
            </Button>
          )}
        </div>
      )}
      {/* <iframe
        width="560"
        height="315"
        frameBorder={0}
        src={src}
      /> */}
    </section>
  );
}
