import { Button, Modal } from 'react-bootstrap';

type Props = {
  open: boolean;
  onClose: () => void;
  onStartOver: () => void;
  firstName: string;
  lastName: string;
  amount: number;
  term: number;
};

export default function SuccessModal({
  open,
  onClose,
  onStartOver,
  firstName,
  lastName,
  amount,
  term,
}: Props) {
  return (
    <Modal show={open} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Заявка одобрена</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        Поздравляем,{' '}
        <strong>
          {lastName} {firstName}
        </strong>
        . <br /> Вам одобрена <strong>{amount}$</strong> на{' '}
        <strong>{term}</strong> дней.
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-secondary" onClick={onClose}>
          Закрыть
        </Button>
        <Button variant="primary" onClick={onStartOver}>
          Начать заново
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
