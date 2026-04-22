import { Container } from 'react-bootstrap';
import { Outlet, useLocation } from 'react-router-dom';

const STEP_TITLES: Record<string, string> = {
  '/step/1': 'Шаг 1 из 3 — Личные данные',
  '/step/2': 'Шаг 2 из 3 — Работа и адрес',
  '/step/3': 'Шаг 3 из 3 — Параметры займа',
};

export default function WizardLayout() {
  const { pathname } = useLocation();
  const title = STEP_TITLES[pathname] ?? '';
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center py-4">
      <Container style={{ maxWidth: 560 }}>
        <h1 className="h4 mb-4">{title}</h1>
        <Outlet />
      </Container>
    </div>
  );
}
