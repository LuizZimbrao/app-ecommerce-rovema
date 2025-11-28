'use client';
import { OfferSegmentEnum, OfferTypeEnum } from '@/enums/offer-enum';
import { z } from 'zod';
import {
  validatePhoneFormat,
  validateZipCodeFormat,
} from '@ademicon/utilities';
import { cpfIsValid } from '../../utils/cpfValidator';

const REQUIRED_MESSAGE = 'Campo obrigatório.';
const INVALID_TYPE_MESSAGE = 'Tipo de dado inválido.';

export const schema = z.object({
  data: z.object({
    customer: z.object({
      name: z
        .string({ message: INVALID_TYPE_MESSAGE })
        .min(1, { message: REQUIRED_MESSAGE }),
      email: z
        .string({ message: INVALID_TYPE_MESSAGE })
        .email({ message: 'Digite um e-mail válido.' }),
      phone: z
        .string({ message: INVALID_TYPE_MESSAGE })
        .refine((value) => validatePhoneFormat(value), {
          message: 'Telefone inválido.',
        }),
      zipCode: z
        .string({ message: INVALID_TYPE_MESSAGE })
        .refine((value) => validateZipCodeFormat(value), {
          message: 'CEP inválido.',
        }),
      document: z
        .string({ message: INVALID_TYPE_MESSAGE })
        .min(11, { message: REQUIRED_MESSAGE })
        .refine((value) => cpfIsValid(value), {
          message: 'CPF inválido.',
        }),
      acceptsTerms: z.literal(true, {
        errorMap: () => ({ message: 'Aceite os termos para continuar.' }),
      }),
      acceptsCommunications: z.boolean({ message: INVALID_TYPE_MESSAGE }),
    }),
    consortium: z.object({
      segment: z.nativeEnum(OfferSegmentEnum),
      credit: z.object({
        value: z.number().min(1),
        valueType: z.nativeEnum(OfferTypeEnum),
        // currency?: z.string(),
      }),
      offer: z.object({
        min: z.number(),
        max: z.number(),
        valueType: z.nativeEnum(OfferTypeEnum),
      }),
    }),
  }),
  metadata: z.object({
    proposal: z.object({
      quantity: z.object({
        min: z.number(),
        max: z.number(),
      }),
    }),
    cookies: z.object({
      hutk: z.string(),
    }),
  }),
});

export type FormFields = z.infer<typeof schema>;

export const defaultValues = {
  data: {
    consortium: {
      segment: OfferSegmentEnum.VEHICLE_SEGMENT,
      credit: {
        valueType: OfferTypeEnum.INSTALLMENT,
      },
      offer: {
        valueType: OfferTypeEnum.INSTALLMENT,
      },
    },
  },
  metadata: {
    proposal: {
      quantity: {
        min: Number(process.env.NEXT_PUBLIC_PROPOSAL_MIN_QUANTITY ?? 0),
        max: Number(process.env.NEXT_PUBLIC_PROPOSAL_MAX_QUANTITY ?? 0),
      },
    },
  },
};
