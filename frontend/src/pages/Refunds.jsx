import React from 'react';
import { XCircle, RefreshCw, AlertTriangle, Mail } from 'lucide-react';

const Refunds = () => {
  return (
    <div style={{ padding: '2rem 1rem', maxWidth: 700, margin: '0 auto', width: '100%' }}>
      <div className="glass-panel animate-fade-in">
        <h1 className="text-2xl font-bold mb-2">Возвраты и отмены</h1>
        <p className="text-muted mb-6" style={{ lineHeight: 1.7 }}>
          PrintGo стремится обеспечить удобную автоматическую печать. Ниже описаны правила возвратов и отмен.
        </p>

        {/* Cancellation Notice */}
        <div style={{ padding: '1.25rem', background: 'var(--warning-50)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(245,158,11,0.2)', marginBottom: '1.25rem' }}>
          <div className="flex items-center gap-2 mb-2">
            <XCircle size={18} style={{ color: 'var(--warning-600)' }} />
            <h3 className="font-bold text-sm">Отмены</h3>
          </div>
          <p className="text-sm text-muted" style={{ lineHeight: 1.7 }}>
            Поскольку печать — автоматический и немедленный физический процесс, <strong style={{ color: 'var(--text-main)' }}>заказ нельзя отменить</strong> после успешной оплаты и попадания документа в очередь печати.
          </p>
        </div>

        {/* Refund Eligibility */}
        <div style={{ padding: '1.25rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem' }}>
          <div className="flex items-center gap-2 mb-3">
            <RefreshCw size={18} style={{ color: 'var(--primary-color)' }} />
            <h3 className="font-bold text-sm">Когда возможен возврат</h3>
          </div>
          <div className="stagger-children" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {[
              { label: 'Сбой оборудования', desc: 'Закончилась бумага, замятие или отключение питания после оплаты, но до печати.' },
              { label: 'Сбой оплаты', desc: 'Деньги списаны, но заказ не создан — автоматический возврат в течение 3–5 рабочих дней.' },
              { label: 'Качество печати', desc: 'Чернила размазаны, текст нечитаем или печать бракованная.' },
            ].map((item) => (
              <div key={item.label} className="flex gap-3" style={{ alignItems: 'flex-start' }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--primary-color)', marginTop: 7, flexShrink: 0 }} />
                <div>
                  <p className="font-semibold text-sm">{item.label}</p>
                  <p className="text-xs text-muted" style={{ lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How to Request */}
        <div style={{ padding: '1.25rem', background: 'var(--primary-50)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(99,102,241,0.15)' }}>
          <div className="flex items-center gap-2 mb-2">
            <Mail size={18} style={{ color: 'var(--primary-color)' }} />
            <h3 className="font-bold text-sm">Как запросить возврат</h3>
          </div>
          <p className="text-sm text-muted" style={{ lineHeight: 1.7 }}>
            Напишите на <strong style={{ color: 'var(--primary-color)' }}>support@printgo.in</strong> в течение 48 часов, указав номер заказа и краткое описание. Одобренные возвраты зачисляются в течение 5–7 рабочих дней.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Refunds;
