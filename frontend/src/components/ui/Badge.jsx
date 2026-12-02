import React from 'react';

const STATUS_LABELS = {
  completed: 'Завершено',
  active: 'Активна',
  paid: 'Оплачено',
  printing: 'Печать',
  cancelled: 'Отменено',
  failed: 'Ошибка',
  error: 'Ошибка',
  pending: 'Ожидание',
  pending_payment: 'Ожидает оплаты',
  waiting: 'В очереди',
  suspended: 'Приостановлена',
  refunded: 'Возврат',
  inactive: 'Неактивна',
  maintenance: 'Обслуживание',
};

export const Badge = ({ status, children, className = '' }) => {
  const getBadgeClass = (s) => {
    switch(s?.toLowerCase()) {
      case 'completed':
      case 'active':
      case 'paid':
        return 'badge-completed';
      case 'printing':
        return 'badge-printing';
      case 'cancelled':
      case 'failed':
      case 'error':
        return 'badge-cancelled';
      case 'pending':
      case 'pending_payment':
      case 'waiting':
      default:
        return 'badge-pending';
    }
  };

  const label = children || STATUS_LABELS[status?.toLowerCase()] || status;

  return (
    <span className={`badge ${getBadgeClass(status)} ${className}`}>
      {label}
    </span>
  );
};
