import React, { createContext, useContext, useState, ReactNode } from 'react';
export interface Truck {
  category: string;
  credit: number;
}
export interface SimulationResult {
  _id: string;
  id: string;
  tenantId: string;
  name: string;
  segment: string;
  group: number;
  participantsTotal: number;
  amount: number;
  installment: {
    value: number;
    reducedValue: number;
    quantityTotal: number;
    quantity: number;
    tax: number;
  };
  administrationTax: number;
  reserveFundTax?: number;
  insuranceTax: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  diff: number;
}

type FormDataSimulatorContextType = {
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
    };
    offer: {
      min: number;
      max: number;
      valueType: string;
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
  results: SimulationResult[];
  trucks: Truck[];
  updateFormData: (data: Partial<FormDataSimulatorContextType>) => void;
};

const FormDataSimulatorContext = createContext<
  FormDataSimulatorContextType | undefined
>(undefined);

export const useFormDataSimulator = () => {
  const context = useContext(FormDataSimulatorContext);
  if (!context) {
    throw new Error(
      'useFormDataSimulator must be used within a FormDataSimulatorProvider'
    );
  }
  return context;
};

export const FormDataSimulatorProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [formData, setFormData] = useState<
    Omit<FormDataSimulatorContextType, 'updateFormData'>
  >({
    customer: {
      name: '',
      email: '',
      phone: '',
      zipCode: '',
      document: '',
      acceptsTerms: false,
      acceptsCommunications: false,
    },
    consortium: {
      segment: '',
      credit: {
        value: 0,
        valueType: '',
      },
      offer: {
        min: 0,
        max: 0,
        valueType: '',
      },
    },
    metadata: {
      proposal: {
        quantity: {
          min:
            parseInt(process.env.NEXT_PUBLIC_PROPOSAL_MIN_QUANTITY || '', 10) ||
            0,
          max:
            parseInt(process.env.NEXT_PUBLIC_PROPOSAL_MAX_QUANTITY || '', 10) ||
            3,
        },
      },
      cookies: {
        hutk: '',
      },
    },
    results: [],
    trucks: [],
  });

  const updateFormData = (data: Partial<FormDataSimulatorContextType>) => {
    setFormData((prevData) => ({ ...prevData, ...data }));
  };

  return (
    <FormDataSimulatorContext.Provider value={{ ...formData, updateFormData }}>
      {children}
    </FormDataSimulatorContext.Provider>
  );
};
