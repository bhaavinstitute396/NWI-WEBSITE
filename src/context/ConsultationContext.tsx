import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';

interface ConsultationContextValue {
  isOpen: boolean;
  defaultKitchenType: string;
  defaultRequirements: string;
  whatsappNotice: string | null;
  openModal: (options?: { kitchenType?: string; requirements?: string; whatsappNotice?: string }) => void;
  closeModal: () => void;
  clearWhatsappNotice: () => void;
}

const ConsultationContext = createContext<ConsultationContextValue | null>(null);

export function ConsultationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultKitchenType, setDefaultKitchenType] = useState('Island Kitchen');
  const [defaultRequirements, setDefaultRequirements] = useState('');
  const [whatsappNotice, setWhatsappNotice] = useState<string | null>(null);

  const openModal = useCallback(
    (options?: { kitchenType?: string; requirements?: string; whatsappNotice?: string }) => {
      if (options?.kitchenType) {
        setDefaultKitchenType(options.kitchenType);
      }
      if (options?.requirements !== undefined) {
        setDefaultRequirements(options.requirements);
      }
      setWhatsappNotice(options?.whatsappNotice ?? null);
      setIsOpen(true);
    },
    []
  );

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setWhatsappNotice(null);
  }, []);

  const clearWhatsappNotice = useCallback(() => {
    setWhatsappNotice(null);
  }, []);

  return (
    <ConsultationContext.Provider
      value={{
        isOpen,
        defaultKitchenType,
        defaultRequirements,
        whatsappNotice,
        openModal,
        closeModal,
        clearWhatsappNotice,
      }}
    >
      {children}
    </ConsultationContext.Provider>
  );
}

export function useConsultation() {
  const ctx = useContext(ConsultationContext);
  if (!ctx) {
    throw new Error('useConsultation must be used within a ConsultationProvider');
  }
  return ctx;
}
