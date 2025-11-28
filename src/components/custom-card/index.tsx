import Image, { type ImageProps } from "next/image";
import { Button } from "antd";
import styles from "./custom-card.module.scss";

type CustomCardContentProps = {
  title?: string;
  subtitle?: string;
  description: string;
  darkBackground?: boolean;
  link?: {
    label: string;
    href: string;
  };
  onLoginClick?: () => void;
};

export function InfoCardContent({
  title,
  subtitle,
  description,
  link,
  darkBackground,
  onLoginClick,
}: CustomCardContentProps) {
  const renderButton = () => {
    if (link?.href && link?.label) {
      return (
        <Button href={link?.href} className={styles.linkButton}>
          {link?.label}
        </Button>
      );
    } else if (link?.label) {
      return (
        <Button className={styles.linkButton} onClick={onLoginClick}>
          {link?.label}
        </Button>
      );
    }
  };

  return (
    <div className={styles.infocardContent}>
      <div>
        {title && <h2>{title}</h2>}
        {subtitle && <h3>{subtitle}</h3>}
        <p
          className={`${styles.description} ${
            darkBackground && styles.darkBackground
          }`}
          dangerouslySetInnerHTML={{ __html: description }}
        />
        {renderButton()}
      </div>
    </div>
  );
}

type CustomCardProps = {
  element: JSX.Element;
};

export function CustomElement({ element }: CustomCardProps) {
  return <div className={styles.infocardBanner}>{element}</div>;
}

type InforCardProps = CustomCardContentProps &
  CustomCardProps & {
    reverse?: boolean;
    id?: string;
  };

export function CustomCard({
  element,
  id,
  reverse,
  darkBackground,
  ...content
}: InforCardProps) {
  return (
    <div
      id={id}
      className={`${styles.infocard} ${
        reverse ? styles["infocard--reverse"] : ""
      }`}
    >
      <InfoCardContent {...content} darkBackground={darkBackground} />
      <CustomElement element={element} />
    </div>
  );
}
