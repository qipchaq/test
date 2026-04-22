import { Form } from 'react-bootstrap';
import PhoneInput from '../../components/PhoneInput';
import StepNav from '../../components/StepNav';
import { useStep1 } from './useStep1';

export default function Step1Personal() {
  const { form, onSubmit } = useStep1();
  const {
    control,
    register,
    formState: { errors },
  } = form;

  return (
    <Form onSubmit={onSubmit} noValidate>
      <PhoneInput
        control={control}
        name="phone"
        error={errors.phone?.message}
      />

      <Form.Group className="mb-3" controlId="firstName">
        <Form.Label>Имя</Form.Label>
        <Form.Control
          type="text"
          {...register('firstName')}
          isInvalid={!!errors.firstName}
        />
        <Form.Control.Feedback type="invalid">
          {errors.firstName?.message}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="lastName">
        <Form.Label>Фамилия</Form.Label>
        <Form.Control
          type="text"
          {...register('lastName')}
          isInvalid={!!errors.lastName}
        />
        <Form.Control.Feedback type="invalid">
          {errors.lastName?.message}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="gender">
        <Form.Label>Пол</Form.Label>
        <Form.Select
          {...register('gender')}
          isInvalid={!!errors.gender}
          defaultValue=""
        >
          <option value="" disabled>
            Выберите пол
          </option>
          <option value="male">Мужской</option>
          <option value="female">Женский</option>
        </Form.Select>
        <Form.Control.Feedback type="invalid">
          {errors.gender?.message}
        </Form.Control.Feedback>
      </Form.Group>

      <StepNav backTo={null} nextLabel="Далее" />
    </Form>
  );
}
