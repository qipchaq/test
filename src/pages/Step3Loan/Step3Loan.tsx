import { Alert, Form } from 'react-bootstrap';
import { Controller } from 'react-hook-form';
import StepNav from '../../components/StepNav';
import SuccessModal from '../../components/SuccessModal';
import { useStep3 } from './useStep3';

export default function Step3Loan() {
  const {
    form,
    onSubmit,
    isSubmitting,
    submitError,
    modalOpen,
    closeModal,
    startOver,
    firstName,
    lastName,
    amount,
    term,
  } = useStep3();
  const { control } = form;

  return (
    <>
      <Form onSubmit={onSubmit} noValidate>
        <Form.Group className="mb-4" controlId="amount">
          <Form.Label>
            Сумма займа: <strong>${amount}</strong>
          </Form.Label>
          <Controller
            control={control}
            name="amount"
            render={({ field }) => (
              <Form.Range
                min={200}
                max={1000}
                step={100}
                value={field.value}
                onChange={(event) =>
                  field.onChange(Number(event.target.value))
                }
              />
            )}
          />
          <div className="d-flex justify-content-between text-muted small">
            <span>$200</span>
            <span>$1000</span>
          </div>
        </Form.Group>

        <Form.Group className="mb-4" controlId="term">
          <Form.Label>
            Срок: <strong>{term}</strong> дней
          </Form.Label>
          <Controller
            control={control}
            name="term"
            render={({ field }) => (
              <Form.Range
                min={10}
                max={30}
                step={1}
                value={field.value}
                onChange={(event) =>
                  field.onChange(Number(event.target.value))
                }
              />
            )}
          />
          <div className="d-flex justify-content-between text-muted small">
            <span>10 дней</span>
            <span>30 дней</span>
          </div>
        </Form.Group>

        {submitError && (
          <Alert variant="danger">
            Не удалось отправить заявку. Попробуйте ещё раз.
          </Alert>
        )}

        <StepNav
          backTo="/step/2"
          nextLabel="Получить займ"
          isSubmitting={isSubmitting}
        />
      </Form>

      <SuccessModal
        open={modalOpen}
        onClose={closeModal}
        onStartOver={startOver}
        firstName={firstName}
        lastName={lastName}
        amount={amount}
        term={term}
      />
    </>
  );
}
