import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

type Props = {
  backTo: string | null;
  nextLabel: string;
  isSubmitting?: boolean;
  nextDisabled?: boolean;
};

export default function StepNav({
  backTo,
  nextLabel,
  isSubmitting = false,
  nextDisabled = false,
}: Props) {
  const navigate = useNavigate();
  return (
    <div className="d-flex justify-content-between mt-4">
      {backTo ? (
        <Button
          variant="outline-secondary"
          type="button"
          onClick={() => navigate(backTo)}
          disabled={isSubmitting}
        >
          Назад
        </Button>
      ) : (
        <span />
      )}
      <Button type="submit" disabled={isSubmitting || nextDisabled}>
        {isSubmitting ? 'Отправка…' : nextLabel}
      </Button>
    </div>
  );
}
