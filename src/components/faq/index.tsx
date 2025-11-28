"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "antd";
import styles from "./faq.module.scss";
import { usePathname } from "next/navigation";

export type FAQProps = {
  id?: string;
  title?: string;
  noBorder?: boolean;
  link?: {
    href: string;
    label: string;
  };
  items: {
    label: string;
    text: string | string[];
  }[];
};

export function FAQ({ title, noBorder, id, items, link }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const pathname = usePathname();
  const isFAQPage = pathname === "/perguntas-frequentes/";

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const renderAnswer = (text: string | string[]) => {
    if (Array.isArray(text)) {
      return (
        <ol className={styles.answerList}>
          {text.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ol>
      );
    }

    return (
      <p
        className={styles.answerText}
        dangerouslySetInnerHTML={{ __html: text }}
      />
    );
  };

  return (
    <div
      id={id}
      className={`${styles.container} ${
        noBorder ? styles.noBorder : styles.border
      }`}
    >
      {title && <h2 className={styles.title}>{title}</h2>}

      <div className={styles.faqAccordionContainer}>
        {items?.map((item, idx) => (
          <div key={idx} className={styles.faqItem}>
            <div
              className={`${styles.faqQuestion} 
              ${openIndex === idx ? styles.open : ""} 
              ${isFAQPage ? styles.faqQuestionOnPage : ""}`}
              onClick={() => toggleIndex(idx)}
            >
              <span>{item.label}</span>
              <span
                className={`${styles.faqIcon} 
                ${openIndex === idx ? styles.open : ""}
              ${isFAQPage ? styles.iconFaqPage : ""}`}
              >
                {openIndex === idx ? "−" : "+"}
              </span>
            </div>

            {openIndex === idx && (
              <div className={styles.faqAnswer}>{renderAnswer(item.text)}</div>
            )}
          </div>
        ))}
      </div>

      {link && (
        <Button className={styles.linkButton} type="primary">
          <Link href={link.href}>{link.label}</Link>
        </Button>
      )}
    </div>
  );
}

export default FAQ;
