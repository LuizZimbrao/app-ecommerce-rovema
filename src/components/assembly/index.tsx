import {Suspense} from 'react';
import { AssemblyList } from './assembly';

type AssemblyProps = {};

export function Assembly({}: AssemblyProps) {
  return (
      <Suspense>
        <AssemblyList />
      </Suspense>
  )
}

