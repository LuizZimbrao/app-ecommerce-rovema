import { Carousel, Table } from 'antd';
import Link from 'next/link';
import { formatCurrency } from '@ademicon/utilities';

import type { SimulationResponse } from '@/lib/simulationApi';
import styles from './simulation.module.scss';

export function SimulationResult({
  response,
}: {
  response?: SimulationResponse;
}) {
  const result = response?.data;
  if (result?.consortiumOffers.length === 0) {
    return <strong>Serviço indisponível</strong>;
  }

  return (
    <Carousel slidesToShow={1} arrows infinite className={styles.carousel}>
      {result?.consortiumOffers.map((offer) => (
        <div key={offer.name}>
          <h3 className={styles.title}>
            Realize seus planos com o Consórcio Rovema Bank
          </h3>
          <div>Confira o plano perfeito para realizar seus objetivos:</div>

          <Table
            className={styles.table}
            showHeader={false}
            columns={[
              { dataIndex: "key", key: "key" },
              {
                dataIndex: "value",
                key: "value",
                align: "end",
                className: styles.value,
              },
            ]}
            pagination={{ position: ["none", "none"] }}
            dataSource={[
              {
                key: "Valor do Crédito:",
                value: formatCurrency(offer?.amount.toFixed(2)),
              },
              ...offer?.installment.value !== offer?.installment.reducedValue ? [{
                key: `Parcela até ${offer?.installment.finalReducedMonth} meses: `,
                value: <>
                  <del className={styles.fullPrice}>
                    de{" "}
                    {formatCurrency(
                      offer?.installment.value.toFixed(2)
                    )}
                  </del>
                  <br />
                  <span>
                    por {" "}
                    {formatCurrency(
                      offer?.installment.reducedValue.toFixed(2)
                    )}
                  </span>
                </>,
              },
              {
                key: `Parcela após ${offer?.installment.finalReducedMonth} meses:`,
                value: formatCurrency(offer?.installment.finalReducedValue.toFixed(2)),
              }] : [{
                key: `Parcelas de:`,
                value: formatCurrency(offer?.installment.value.toFixed(2)),
              }],
              {
                key: "Prazo:",
                value: offer?.installment.monthsRemaining + " meses",
              },
            ]}
          />

          <small>
            A parcela do consórcio é formada por fundo comum (crédito) mais taxa
            de administração e fundo de reserva. Valores e condições poderão
            sofrer alterações sem prévio aviso. Correção anual pelo INPC.
          </small>

          {/* <Link
            href={`${process.env.NEXT_PUBLIC_ECOMMERCE_APP}/?id=${offer.id}&simulationId=${result.id}`}
            target="_blank"
            className={styles.contractButton}
          >
            Contratar
          </Link> */}

          <Link
            href="https://api.whatsapp.com/send?phone=551150391341"
            target="_blank"
            className={styles.contractButton}
          >
            Fale com um especialista
          </Link>
        </div>
      ))}
    </Carousel>
  );
}
