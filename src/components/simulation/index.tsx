import { defaultValues } from './form';
import { Simulation as SimulationClient, SimulationProps } from './simulation';

export function Simulation(props: SimulationProps) {
  return <SimulationClient defaultValues={defaultValues} {...props} />;
}
