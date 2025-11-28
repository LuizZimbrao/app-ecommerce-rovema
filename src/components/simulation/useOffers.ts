import { useEffect, useState } from 'react';

import { OfferSegmentEnum, OfferTypeEnum } from '../../enums/offer-enum';
import {
  OfferResponseData,
  offers,
} from '../../lib/ecommerceApi';

export type ChangeOfferFunction = (
  props: Partial<OfferResponseData & { value: number, valueType: OfferTypeEnum }>
) => void;

const changeOffer = async (
  segment: OfferSegmentEnum,
  valueType: OfferTypeEnum,
  onChange: ChangeOfferFunction
) => {
  const { data } = await offers({ segment, valueType });

  if (!data) {
    onChange({ value: 0 });

    return;
  }

  onChange({
    value: Math.round((data.min + data.max) / 2),
    min: data.min,
    max: data.max,
    valueType,
  });

  return data;
};

export function useOffers(
  segment: OfferSegmentEnum,
  valueType: OfferTypeEnum,
  onChange: ChangeOfferFunction
) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<OfferResponseData>();

  useEffect(() => {
    if (segment && valueType) {
      setLoading(true);

      changeOffer(segment, valueType, onChange)
        .then((data) => setData(data))
        .finally(() => setLoading(false));
    }
  }, [onChange, segment, valueType]);

  return { data, loading };
}
