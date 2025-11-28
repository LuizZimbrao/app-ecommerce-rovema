import { FaBarcode, FaRegIdBadge } from "react-icons/fa";

import { Component } from "./content";

import { FaClipboardQuestion, FaHandHoldingDollar } from "react-icons/fa6";
import { LionIcon } from "@/icons/lion";

export const client: Array<Component> = [
  {
    key: "Banner",
    props: {
      title: "Área do cliente",
      details: [
        {
          title: "<strong>Atualize seus</strong><br />dados cadastrais",
          Icon: "/icons/add.svg",
        },
        {
          title: "<strong>Emita segunda</strong><br />via de boleto",
          Icon: "/icons/receipt.svg",
        },
        {
          title: "<strong>Consulte a</strong><br />situação da cota",
          Icon: "/icons/income-reports.svg",
        },
        {
          title: "<strong>Confira os</strong><br />valores a devolver",
          Icon: "/icons/profit.svg",
        },
        {
          title: "<strong>Informe de</strong><br />rendimentos IRPF",
          Icon: "/icons/lion.svg",
        },
      ],
    },
  },
  {
    key: "Assembly",
    props: {},
  },
  {
    key: "Results",
    props: {},
  },
];
