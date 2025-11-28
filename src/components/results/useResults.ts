import {
  getResultsByMonth,
  getResultsListMonth,
  ResultAssembliesResponse,
  ResultAssemblyResponse
} from "@/lib/simulationApi";
import {useEffect, useState} from "react";


export const useResults = () => {

  const info = {
    partnerId: 14,
    productId: 102
  }

  const [listDates, setListDates] = useState<ResultAssembliesResponse>();
  const [results, setResults] = useState<ResultAssemblyResponse>();
  const [monthView, setMonthView] = useState<string>();
  const [paginationList, setPaginationList] = useState<any>({
    page: 1,
    itemsPerPage: 4,
    totalItems: 0,
    totalPages: 0,
    startIndex: 0,
    endIndex: 4,
  });
  const [paginationTable, setPaginationTable] = useState<any>({
    page: 1,
    itemsPerPage: 8,
    totalItems: 0,
    totalPages: 0,
    startIndex: 0,
    endIndex: 10,
  });

  useEffect(() => {
    getResultsListMonth(info).then(({ data }) => {
      setPaginationList({
        ...paginationList,
        totalItems: data.data.length,
        totalPages: Math.ceil(data.data.length / paginationList.itemsPerPage)
      })
      setListDates(data)
      setMonthView(data.data[0].mes_ano);

    });
  }, []);

  useEffect(() => {

    if(monthView) {
      getResultsByMonth({
        ...info,
        monthYear: monthView
      }).then(({ data }) => {
        setResults(data);
        setPaginationTable({
          ...paginationTable,
          page: 1,
          totalItems: data.data.length,
          totalPages: Math.ceil(data.data.length / paginationTable.itemsPerPage)
        })
      })
    }
  },[monthView])

  const selectMonth = ( month: string) => {
    setMonthView(month);
  }

  return {
    selectMonth,
    monthView,
    listDates,
    paginationList,
    setPaginationList,
    results,
    paginationTable,
    setPaginationTable,
  };

}