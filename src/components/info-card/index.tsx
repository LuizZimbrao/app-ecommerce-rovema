'use client';
import Image, { type ImageProps } from "next/image";
import { Button, Card } from "antd";
import styles from "./info-card.module.scss";
import { useRef, useState } from "react";
import { PauseCircleOutlined, PlayCircleOutlined } from "@ant-design/icons";
import { FaPause, FaPlay } from "react-icons/fa";

type InfoCardContentProps = {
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
}: InfoCardContentProps) {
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
      <div className={styles.content}>
        <Image
          alt="Logo Popcom"
          src="/logo-consorcio-white.png"
          width={200}
          height={30}
          className={styles.logo}
        />
        <p className={styles.title}>
          Planejar e economizar<br />
          <b>está  no nosso DNA!</b>
        </p>
        <div className={styles.infocardBannerMobile}>
          <video width="100%" height="auto" muted autoPlay={true} controls>
            <source
              src="/video/video-rovemabank.mp4"
              type="video/mp4"
              className={styles.videoMobile}
            />
            Seu navegador não suporta a tag de vídeo.
          </video>
        </div>
        <p className={styles.subtitle}>
          O <b>Consórcio Rovema Bank</b> é uma maneira simples e segura de adquirir
          veículos ou serviços com muito mais vantagem. É coisa de loko! Aqui
          não tem juros e nem entrada. Conheça nossas condições exclusivas e
          saia feliz da vida.
        </p>
        {renderButton()}
      </div>
    </div>
  );
}

type InfoCardBannerProps = {
  src: ImageProps["src"];
};

export function InfoCardBanner({ src }: InfoCardBannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showButton, setShowButton] = useState(true);
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setIsPlaying(true);

      // Exibe o botão por 3 segundos após dar play
      setShowButton(true);
      hideTimeoutRef.current && clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = setTimeout(() => {
        setShowButton(false);
      }, 3000);
    } else {
      video.pause();
      setIsPlaying(false);
      setShowButton(true); // mostra ao pausar
    }
  };

  const handleMouseEnter = () => {
    setShowButton(true);
    hideTimeoutRef.current && clearTimeout(hideTimeoutRef.current);
  };

  const handleMouseLeave = () => {

    if (isPlaying) {
      hideTimeoutRef.current = setTimeout(() => {
        setShowButton(false);
      }, 500);
    }
  };

  return (
    <div className={styles.infocardBanner}>
      <div
        className={styles.customVideoContainer}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <video
          ref={videoRef}
          src="/video/video-rovemabank.mp4"
          className={styles.video}
        />
        {showButton && (
          <button onClick={togglePlay} className={styles.playPauseButton}>
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>
        )}
      </div>
    </div>
  );
}


type InfoCardProps = InfoCardContentProps &
  InfoCardBannerProps & {
    reverse?: boolean;
    id?: string;
  };

export function InfoCard({
  src,
  id,
  reverse,
  darkBackground,
  ...content
}: InfoCardProps) {
  return (
    <div
      id={id}
      className={`container ${styles.infocard} ${
        reverse ? styles["infocard--reverse"] : ""
      }`}
    >
      <InfoCardContent {...content} darkBackground={darkBackground} />
      <InfoCardBanner src={src} />
    </div>
  );
}
