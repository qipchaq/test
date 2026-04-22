import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import {
  useWizard,
  selectPersonal,
  selectSetPersonal,
} from '../../store/wizard';
import { personalSchema, type PersonalData } from '../../schemas/personal';

export function useStep1() {
  const personal = useWizard(selectPersonal);
  const setPersonal = useWizard(selectSetPersonal);
  const navigate = useNavigate();

  const form = useForm<PersonalData>({
    resolver: zodResolver(personalSchema),
    defaultValues: personal,
    mode: 'onTouched',
  });

  const onSubmit = form.handleSubmit((data) => {
    setPersonal(data);
    navigate('/step/2');
  });

  return { form, onSubmit };
}
