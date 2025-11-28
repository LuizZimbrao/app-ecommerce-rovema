'use client';
import { usePathname } from "next/navigation";

import { layout } from '../../constants/content';
import { Footer } from '../footer';
import { Header } from '../header';

type SectionProps = {
  children: React.ReactNode;
};

export function Section({ children }: SectionProps) {
  const pathname = usePathname();

  return pathname === "/simulador/" ? (
    children
  ) : (
    <>
      <Header />
      {children}
      <Footer
        {...layout.footer}
        overlap={pathname === "/" || pathname === "/perguntas-frequentes/"}
      />
    </>
  );
}
