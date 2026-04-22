import { Navigate, Route, Routes } from 'react-router-dom';
import WizardLayout from './components/WizardLayout';
import StepGuard from './components/StepGuard';
import Step1Personal from './pages/Step1Personal';
import Step2AddressWork from './pages/Step2AddressWork';
import Step3Loan from './pages/Step3Loan';

export default function App() {
  return (
    <Routes>
      <Route element={<WizardLayout />}>
        <Route path="/" element={<Navigate to="/step/1" replace />} />
        <Route path="/step/1" element={<Step1Personal />} />
        <Route
          path="/step/2"
          element={
            <StepGuard requires={['personal']}>
              <Step2AddressWork />
            </StepGuard>
          }
        />
        <Route
          path="/step/3"
          element={
            <StepGuard requires={['personal', 'addressWork']}>
              <Step3Loan />
            </StepGuard>
          }
        />
        <Route path="*" element={<Navigate to="/step/1" replace />} />
      </Route>
    </Routes>
  );
}
