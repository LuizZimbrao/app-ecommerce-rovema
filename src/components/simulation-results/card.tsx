import { Button, Divider } from "antd";
import styles from "./simulation.module.scss";
import { FaHeart } from "react-icons/fa";
import { SimulationResponse } from "@/lib/simulationApi";
import { formatPrice } from "@/utils/formatPrice";

const item = [
  {
    value: "24,20%",
    deadline: "215",
    credit: "921.420,00",
    installments: "306,24",
    best: false,
  },
  {
    value: "24,20%",
    deadline: "215",
    credit: "921.420,00",
    installments: "306,24",
    best: false,
  },
  {
    value: "24,20%",
    deadline: "215",
    credit: "921.420,00",
    installments: "306,24",
    best: true,
  },
];

export function Card(data: SimulationResponse | null) {
  const bestOffer = data?.data?.consortiumOffers?.reduce((best, current) => {
    return current.installment.value < best.installment.value ? current : best;
  });

  return (
    <div className={styles.containerCard}>
      {data?.data?.consortiumOffers?.map((item, index) => (
        <div key={item.id || index} className={styles.card}>
          {item.id === bestOffer?.id && (
            <p className={styles.theBest}>
              <FaHeart />O mais vendido
            </p>
          )}
          <div className={styles.data}>
            <p className={styles.deadline}>
              Prazo do Plano <br />
              <b>{item.installment.monthsTotal}</b> <span>meses</span>
            </p>
            <p className={styles.deadline}>
              Taxa Adm. <br />
              <b>{item.installment.tax}</b> <span>%</span>
            </p>
          </div>
          <Divider />
          <p className={styles.value}>
            Valor do Crédito <br />
            <b>{formatPrice(item.amount)}</b>
          </p>
          <Divider />
          <p className={styles.installments}>
            Parcelas a partir de
            <br />
            <b>{formatPrice(item.installment.value)}</b>
          </p>

          {/* <Button type="primary" className={styles.hireButton}>
            Contratar 100% Digital
          </Button> */}
          <Button type="primary" className={styles.linkButton} href='https://api.whatsapp.com/send?phone=5541996723385' target='_blank'>
            Falar com Especialista
          </Button>

          <p className={styles.terms}>
            Parcelas reduzidas calculadas com contribuição de fundo comum reduzido
            até o 24º mês ou até a contemplação, o que ocorrer primeiro,
            quando serão recalculadas no prazo restante.
          </p>
        </div>
      ))}
    </div>
  );
}
