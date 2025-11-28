import { offers } from '@/lib/ecommerceApi';
import { defaultValues } from './form';
import { Simulation as SimulationClient, SimulationProps } from './simulation';

export async function Simulation(props: SimulationProps) {
  const resp = await offers({
    segment: defaultValues.data.consortium.segment,
    valueType: defaultValues.data.consortium.credit.valueType,
  });

  if (!resp.data)
    return <SimulationClient defaultValues={defaultValues} {...props} />;

  return (
    <SimulationClient
      defaultValues={{
        ...defaultValues,
        data: {
          ...defaultValues.data,
          consortium: {
            ...defaultValues.data.consortium,
            offer: {
              ...defaultValues.data.consortium.offer,
              min: resp.data.min,
              max: resp.data.max,
            },
            credit: {
              ...defaultValues.data.consortium.credit,
              value: Math.round((resp.data.min + resp.data.max) / 2),
            },
          },
        },
      }}
      {...props}
    />
  );
}
