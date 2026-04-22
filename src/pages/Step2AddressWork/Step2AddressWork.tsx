import { Alert, Button, Form, Spinner } from 'react-bootstrap';
import StepNav from '../../components/StepNav';
import { useStep2 } from './useStep2';

export default function Step2AddressWork() {
  const { form, onSubmit, categories, isLoading, error, retry } = useStep2();
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <Form onSubmit={onSubmit} noValidate>
      {error && (
        <Alert
          variant="danger"
          className="d-flex align-items-center justify-content-between"
        >
          <span>Не удалось загрузить список мест работы.</span>
          <Button size="sm" variant="outline-danger" onClick={retry}>
            Повторить
          </Button>
        </Alert>
      )}

      <Form.Group className="mb-3" controlId="workplace">
        <Form.Label>Место работы</Form.Label>
        {isLoading ? (
          <div className="form-control d-flex align-items-center text-muted">
            <Spinner animation="border" size="sm" className="me-2" /> Загрузка…
          </div>
        ) : (
          <Form.Select
            {...register('workplace')}
            isInvalid={!!errors.workplace}
            defaultValue=""
            disabled={!!error}
          >
            <option value="" disabled>
              Выберите место работы
            </option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </Form.Select>
        )}
        <Form.Control.Feedback type="invalid">
          {errors.workplace?.message}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="address">
        <Form.Label>Адрес проживания</Form.Label>
        <Form.Control
          type="text"
          {...register('address')}
          isInvalid={!!errors.address}
        />
        <Form.Control.Feedback type="invalid">
          {errors.address?.message}
        </Form.Control.Feedback>
      </Form.Group>

      <StepNav
        backTo="/step/1"
        nextLabel="Далее"
        nextDisabled={isLoading || !!error}
      />
    </Form>
  );
}
