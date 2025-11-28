"use client";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { Button } from "antd";
import { useResults } from "./useResults";
import styles from "./results.module.scss";
import Image from "next/image";

export function ResultsTable() {
  const {
    paginationList,
    paginationTable,
    setPaginationList,
    setPaginationTable,
    results,
    listDates,
    monthView,
    selectMonth,
  } = useResults();

  const startIndexList =
    (paginationList.page - 1) * paginationList.itemsPerPage;
  const endIndexList = startIndexList + paginationList.itemsPerPage;
  const currentMonthList: any =
    listDates?.data.slice(startIndexList, endIndexList) || [];

  const startIndexTable =
    (paginationTable.page - 1) * paginationTable.itemsPerPage;
  const endIndexTable = startIndexTable + paginationTable.itemsPerPage;
  const currentItemsTable: any =
    results?.data.slice(startIndexTable, endIndexTable) || [];

  // const CATEGORIES = [
  //   {
  //     category: "A",
  //     description: "1800",
  //     groups: [1171, 1172, 3013, 1503, 1504],
  //   },
  //   {
  //     category: "B",
  //     description: 1800,
  //     groups: [1171, 1172, 3013, 1503, 1504],
  //   },
  //   {
  //     category: "C",
  //     description: 1800,
  //     groups: [8000],
  //   },
  // ];

  return (
    <div className={`container ${styles.container}`}>
      <Image
        src="/decoration/pop-con.png"
        alt="Pop con"
        width={1920}
        height={1000}
        className={styles.decoration}
      />
      <div className={styles.content}>
        <Image
          src="/images/ratinho-sorridente.png"
          alt="Ratinho"
          width={204}
          height={464}
          className={styles.ratinho}
        />
        <div className={styles.contentTable}>
          <h1 className={styles.titleMobile}>Resultados</h1>
          <div className={styles.dateList}>
            <h1>Resultados</h1>
            {currentMonthList?.map((item: any, index: number) => {
              return (
                <div
                  key={index}
                  onClick={() => selectMonth(item.mes_ano)}
                  className={`${styles.dateButton} ${
                    monthView === item.mes_ano
                      ? styles["dateButton--active"]
                      : ""
                  }`}
                >
                  <strong>{item.mes_ano_ex}</strong>
                  <span>Ver resultado</span>
                </div>
              );
            })}

            <div className={styles.actions}>
              {listDates !== undefined && (
                <p>
                  {Number(paginationList.page)} de{" "}
                  {Math.ceil(paginationList.totalPages)}
                </p>
              )}
              <Button
                type="text"
                onClick={() =>
                  setPaginationList({
                    ...paginationList,
                    page: paginationList.page - 1,
                  })
                }
                icon={<FaArrowLeft />}
                aria-label="Página anterior"
                disabled={paginationList.page === 1}
              />
              <Button
                type="text"
                onClick={() =>
                  setPaginationList({
                    ...paginationList,
                    page: paginationList.page + 1,
                  })
                }
                icon={<FaArrowRight />}
                aria-label="Próxima página"
                disabled={paginationList.page === paginationList.totalPages}
              />
            </div>
          </div>

          <div className={styles.tableContainer}>
            <div className={styles.scrollWrapper}>
              <table className={styles.table}>
                <thead className={styles.tableHead}>
                  <tr>
                    <th>Etapa</th>
                    <th>Grupo</th>
                    <th>Quota</th>
                    <th>Tipo</th>
                    <th>Lance</th>
                  </tr>
                </thead>
                <tbody className={styles.tableBody}>
                  {!!results &&
                    currentItemsTable.map((item: any, index: number) => {
                      return (
                        <tr key={index}>
                          <td className={`${styles.column} ${styles.idColumn}`}>
                            0001
                          </td>
                          <td className={styles.column}>{item?.cd_grupo}</td>
                          <td className={styles.column}>{item?.cd_cota_ex}</td>
                          <td className={styles.column}>
                            {item?.modalidade === "Sorteio"
                              ? "Sorteio"
                              : "Lance"}
                          </td>
                          <td className={styles.column}>{item.va_pe_lance}%</td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
            <div className={styles.actionsTable}>
              <div className={styles.actionsTableFooter}>
                <span className={styles.spanText}>
                  Total geral: <span>{results?.metaData.totalGeral}</span>
                </span>
                <span className={styles.spanText}>
                  Sorteio: <span>{results?.metaData.totalSorteio}</span>
                </span>
                <span className={styles.spanText}>
                  Lances: <span>{results?.metaData.totalLances}</span>
                </span>
              </div>
              <div>
                {results !== undefined && (
                  <span>
                    {Number(paginationTable.page)} de{" "}
                    {Math.ceil(paginationTable.totalPages)}
                  </span>
                )}
                <Button
                  type="text"
                  onClick={() =>
                    setPaginationTable({
                      ...paginationTable,
                      page: paginationTable.page - 1,
                    })
                  }
                  icon={<FaArrowLeft />}
                  aria-label="Página anterior"
                  disabled={paginationTable.page === 1}
                />
                <Button
                  type="text"
                  onClick={() =>
                    setPaginationTable({
                      ...paginationTable,
                      page: paginationTable.page + 1,
                    })
                  }
                  icon={<FaArrowRight />}
                  aria-label="Próxima página"
                  disabled={paginationTable.page === paginationTable.totalPages}
                />
              </div>
            </div>
            {/* <div className={styles.contentCategory}>
              {CATEGORIES.map((item, index) => (
                <div className={styles.category}>
                  <span className={styles.categoryTitle}>
                    Categoria {item.category}
                  </span>
                  <p className={styles.description}>
                    <Image
                      src="/icons/person.svg"
                      alt="Icone"
                      width={18}
                      height={18}
                      className={styles.icon}
                    />
                    {item.description} participantes
                  </p>
                  <p className={styles.groups}>{item.groups.join(" | ")}</p>
                </div>
              ))}
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}
