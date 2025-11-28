import { Suspense } from 'react';

import { ResultsTable } from './results-table';

type ResultsProps = {};

export function Results({ }: ResultsProps) {
  return (
    <Suspense>
      <ResultsTable />
    </Suspense>
  );
}
