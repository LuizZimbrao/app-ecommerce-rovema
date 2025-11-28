import type { ComponentProps } from "react";

import { FaFacebookSquare, FaInstagram, FaYoutube } from "react-icons/fa";

import { THANKYOU_PAGE_COMPONENTS } from "@/components";

type ComponentKey = keyof typeof THANKYOU_PAGE_COMPONENTS;

type ComponentMap = {
  [K in ComponentKey]: {
    key: K;
    props: ComponentProps<(typeof THANKYOU_PAGE_COMPONENTS)[K]>;
  };
};

export type Component = ComponentMap[ComponentKey];

export const layout = {
  footer: {
    social: [
      {
        Icon: FaInstagram,
        link: "https://www.instagram.com/rovemabank/",
      },
      {
        Icon: FaYoutube,
        link: "https://www.youtube.com/@rovemabank",
      },
      {
        Icon: FaFacebookSquare,
        link: "https://www.facebook.com/rovemabank",
      },
    ],
    partners: [
      {
        name: "Membro",
        image: "/partners/abac.svg",
      },
      {
        name: "Regulado",
        image: "/partners/bc.svg",
      },
      {
        name: "Auditado",
        image: "/partners/pwc.svg",
      },
    ],
  },
  whatsapp: "https://api.whatsapp.com/send?phone=4138911635",
};
