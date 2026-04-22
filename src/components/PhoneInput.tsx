import { Form } from 'react-bootstrap';
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from 'react-hook-form';
import { IMaskInput } from 'react-imask';

type Props<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  error?: string;
};

export default function PhoneInput<T extends FieldValues>({
  control,
  name,
  error,
}: Props<T>) {
  return (
    <Form.Group className="mb-3" controlId={`field-${name}`}>
      <Form.Label>Телефон</Form.Label>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <Form.Control
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            as={IMaskInput as any}
            mask={'\\0### ### ###'}
            definitions={{ '#': /\d/ }}
            lazy={false}
            placeholderChar="_"
            type="tel"
            value={(field.value as string) ?? ''}
            onAccept={(value: string) => field.onChange(value)}
            onBlur={field.onBlur}
            isInvalid={!!error}
          />
        )}
      />
      <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
    </Form.Group>
  );
}
