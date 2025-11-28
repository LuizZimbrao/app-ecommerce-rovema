'use client';

import { type ReactNode, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export function Portal({
  selector,
  children,
}: {
  selector: string;
  children?: ReactNode;
}) {
  const [element, setElement] = useState<Element | null>(null);

  useEffect(() => {
    setElement(document.querySelector(selector));
  }, [selector]);

  if (element) {
    return createPortal(children, element);
  }

  return <></>;
}
