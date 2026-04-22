import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import {
  useWizard,
  selectAddressWork,
  selectSetAddressWork,
} from '../../store/wizard';
import {
  addressWorkSchema,
  type AddressWorkData,
} from '../../schemas/addressWork';
import { useCategories } from '../../hooks/useCategories';

export function useStep2() {
  const addressWork = useWizard(selectAddressWork);
  const setAddressWork = useWizard(selectSetAddressWork);
  const navigate = useNavigate();

  const form = useForm<AddressWorkData>({
    resolver: zodResolver(addressWorkSchema),
    defaultValues: addressWork,
    mode: 'onTouched',
  });

  const onSubmit = form.handleSubmit((data) => {
    setAddressWork(data);
    navigate('/step/3');
  });

  const { data: categories = [], isLoading, error, refetch } = useCategories();

  return {
    form,
    onSubmit,
    categories,
    isLoading,
    error,
    retry: () => refetch(),
  };
}
