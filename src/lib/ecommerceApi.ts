import { OfferSegmentEnum, OfferTypeEnum } from '@/enums/offer-enum';
import axios, { AxiosResponse } from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_ECOMMERCE_API_URL,
  headers: { 
    "api-token": process.env.NEXT_PUBLIC_ECOMMERCE_API_TOKEN,
    "x-tenant-id": process.env.NEXT_PUBLIC_ECOMMERCE_API_TENANT_ID
   }
});

const TENANT_ID = process.env.NEXT_PUBLIC_ECOMMERCE_API_TENANT_ID 

export type OfferResponseData = {
  min: number,
  max: number,
};

export async function offers(query: {
  segment: OfferSegmentEnum;
  valueType: OfferTypeEnum;
}): Promise<AxiosResponse<OfferResponseData>> {
  return api.get<OfferResponseData>('/consortium-credit/offers-values', { params: { ...query, tenantId: TENANT_ID } });
}

export async function findCredits({ data, metadata }: SimulationBody) {
  return api.get<ConsortiumCredit[]>('/consortium-credit/find', {
    params: {
      tenantId: TENANT_ID,
      valueType: data.consortium.credit.valueType,
      value: data.consortium.credit.value,
      segment: data.consortium.segment,
      limit: metadata.proposal.quantity.max,
    }
  });
}

export interface ConsortiumCredit {
  _id: string
  tenantId: string
  name: string
  segment: string
  group: string
  amount: number
  installment: Installment
  insuranceTax: number
  active: boolean
  salesPlan: SalesPlan
  createdAt: string
  updatedAt: string
  __v: number
  diff: number
}

export interface Installment {
  value: number
  reducedValue: number
  quantityTotal: number
  quantity: number
  tax: number
  _id: string
  createdAt: string
  updatedAt: string
}

export interface SalesPlan {
  idProduct: string
  idGroup: string
  idSalesPlan: string
  salesPlanName: string
  idTypeSaleGroup: string
  idProperty: string
  idPlanTax: string
  diluted: boolean
  hole: boolean
  _id: string
}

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
