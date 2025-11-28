import { OfferSegmentEnum, OfferTypeEnum } from '@/enums/offer-enum';
import axios, { AxiosResponse } from 'axios';
import { JSX } from 'react';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: { 'X-Tenant-Id': process.env.NEXT_PUBLIC_TENANT_ID },
});

export type OfferResponseData = {
  min: number;
  max: number;
  segment: OfferSegmentEnum;
  valueType: OfferTypeEnum;
  currency?: string;
};

export type OfferResponse = {
  data: OfferResponseData;
};

export type SimulationResponse = {
  data: {
    map(arg0: (item: any, index: any) => JSX.Element): import("react").ReactNode;
    id: string;
    consortium: {
      segment: OfferSegmentEnum;
      credit: {
        value: number;
        valueType: OfferTypeEnum;
        // currency: string,
      };
      offer: {
        valueType: OfferTypeEnum;
        min: number;
        max: number;
      };
    };
    consortiumOffers: {
      id: string;
      name: string;
      amount: number;
      group: string;
      groupStatus: string;
      segment: string;
      administrationFee: number;
      insuranceFee: number;
      reserveFundFee: number;
      installment: {
        value: number;
        reducedValue: number;
        quantity?: number;
        quantityTotal?: number;
        tax: number;
        finalReducedValue: number;
        finalReducedMonth: number;
        monthsTotal: number;
        monthsRemaining: number;
        fee: number;
      };
      participants: {
        total: number;
        remaining: number;
      };
      salesPlans: {
        id: string;
        name: string;
        type: 'reduced' | 'after-reduced' | string;
        creditValue: number;
        installmentValue: number;
        planDurationMonths: number;
        administrationFeePercentage: number;
        insuranceFeePercentage: number;
        digitalContractOption: string;
        specialistContactOption: string;
        note: string;
      }[];
    }[]; 
  };
};

export type SimulationBody = {
  data: {
    customer: {
      name: string;
      email: string;
      phone: string;
      zipCode: string;
      document: string;
      acceptsTerms: boolean;
      acceptsCommunications: boolean;
    };
    consortium: {
      segment: string;
      credit: {
        value: number;
        valueType: string;
        // currency?: string,
      };
      offer: {
        valueType: string;
        min: number;
        max: number;
      };
    };
  };
  metadata: {
    proposal: {
      quantity: {
        min: number;
        max: number;
      };
    };
    cookies: {
      hutk: string;
    };
  };
};

export async function offers(query: {
  segment: OfferSegmentEnum;
  valueType: OfferTypeEnum;
}): Promise<AxiosResponse<OfferResponse>> {
  return api.get<OfferResponse>('/offers', { params: query });
}

export async function simulation(data: SimulationBody) {
  return api.post<
    SimulationResponse,
    AxiosResponse<SimulationResponse>,
    SimulationBody
  >('/simulations/ecommerce', data);
}

export async function getResultSimulation(id: string) {
  console.log("API >>>>>>", id);
  const resp = await api.get<
    SimulationResponse,
    AxiosResponse<SimulationResponse>,
    SimulationBody
  >(`/simulations/${id}`);


  return resp.data;
}

export async function getAssemblies(filter: {
  page: number;
  pageSize: number;
  sort: string;
  segment: OfferSegmentEnum;
}) {
  return api.get<AssembliesResponse>('/assemblies', { params: filter });
}

export async function getAssembly(id: string) {
  return api.get<AssemblyResponse>(`/assemblies/${id}`);
}

export type AssembliesResponse = {
  data: {
    id: string;
    date: string;
  }[];
  pagination: {
    page: number;
    pageSize: number;
    count: number;
    pageCount: number;
  };
};

export type AssemblyResponse = {
  id: string;
  date: string;
  count: number;
  groups: string[];
  participants: string[];
  extractions: { [key: string]: string[] };
};


// novos endpoints referentes a nova listagem de resultados

export type ResultAssembliesResponse = {
  data: {
    mes_ano: string,
    mes_ano_ex: string,
  }[]
}

export type ResultAssemblyResponse = {
  data: {
    id_unidade_negocio: string,
    "nm_unidade_negocio": string,
    "mes_ano": string,
    "modalidade": string,
    "cd_grupo": string,
    "cd_cota_ex": string,
    "nm_ponto_venda": string,
    "va_pe_lance": string
  }[],
  metaData:{
    totalGeral: number,
    totalSorteio: number,
    totalLances: number,
  }


}

export const getResultsListMonth = async (info: {partnerId: number,productId: number}) => {
  return api.get(`/assemblies/results/last-months?idParceiro=${info.partnerId}&idProduto=${info.productId}`);
}

export const getResultsByMonth = async (info: {partnerId: number, monthYear: string | undefined, productId: number} ) => {
  return api.get(`/assemblies/results/new-format?mesAno=${info.monthYear}&idParceiro=${info.partnerId}&idProduto=${info.productId}`);
}

export const getNewFormatCalendar = async (info: {partnerId: number, productId: number}) => {
  return api.get(`/assemblies/calendar/new-format?idParceiro=${info.partnerId}&idProduto=${info.productId}`)
}