import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import {
  useWizard,
  selectPersonal,
  selectAddressWork,
} from '../store/wizard';
import { personalSchema } from '../schemas/personal';
import { addressWorkSchema } from '../schemas/addressWork';

type Requirement = 'personal' | 'addressWork';

type Props = {
  requires: Requirement[];
  children: ReactNode;
};

export default function StepGuard({ requires, children }: Props) {
  const personal = useWizard(selectPersonal);
  const addressWork = useWizard(selectAddressWork);

  if (
    requires.includes('personal') &&
    !personalSchema.safeParse(personal).success
  ) {
    return <Navigate to="/step/1" replace />;
  }
  if (
    requires.includes('addressWork') &&
    !addressWorkSchema.safeParse(addressWork).success
  ) {
    return <Navigate to="/step/2" replace />;
  }

  return <>{children}</>;
}
