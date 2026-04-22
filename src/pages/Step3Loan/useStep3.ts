import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import {
  useWizard,
  selectPersonal,
  selectLoan,
  selectSetLoan,
  selectClearAll,
} from '../../store/wizard';
import { loanSchema, type LoanData } from '../../schemas/loan';
import { useSubmitLoan } from '../../hooks/useSubmitLoan';

export function useStep3() {
  const personal = useWizard(selectPersonal);
  const loan = useWizard(selectLoan);
  const setLoan = useWizard(selectSetLoan);
  const clearAll = useWizard(selectClearAll);
  const navigate = useNavigate();

  const [modalOpen, setModalOpen] = useState(false);

  const form = useForm<LoanData>({
    resolver: zodResolver(loanSchema),
    defaultValues: loan,
    mode: 'onTouched',
  });

  const submitMutation = useSubmitLoan();

  const onSubmit = form.handleSubmit(async (data) => {
    setLoan(data);
    const fullName =
      `${personal.firstName ?? ''} ${personal.lastName ?? ''}`.trim();
      
    await submitMutation.mutateAsync({ title: fullName });
    setModalOpen(true);
  });

  const closeModal = () => setModalOpen(false);
  const startOver = () => {
    setModalOpen(false);
    clearAll();
    navigate('/step/1');
  };

  const [amount, term] = useWatch({
    control: form.control,
    name: ['amount', 'term'],
  });

  return {
    form,
    onSubmit,
    isSubmitting: submitMutation.isPending,
    submitError: submitMutation.error,
    modalOpen,
    closeModal,
    startOver,
    firstName: personal.firstName ?? '',
    lastName: personal.lastName ?? '',
    amount,
    term,
  };
}
