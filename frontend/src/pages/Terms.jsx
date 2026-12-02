import React from 'react';
import { Shield, Eye, UserCheck, Server } from 'lucide-react';

const sections = [
  {
    icon: UserCheck,
    color: 'var(--primary-color)',
    bg: 'var(--primary-50)',
    title: '1. Использование сервиса',
    text: 'Киоск PrintGo предназначен для законной личной и деловой печати. Запрещено печатать незаконные, откровенные или защищённые авторским правом материалы без разрешения правообладателя.'
  },
  {
    icon: Eye,
    color: 'var(--success-500)',
    bg: 'var(--success-50)',
    title: '2. Конфиденциальность документов',
    text: 'Мы серьёзно относимся к вашей конфиденциальности. Загруженные документы шифруются и автоматически удаляются сразу после завершения или отмены печати. Мы не храним и не просматриваем содержимое ваших файлов.'
  },
  {
    icon: Shield,
    color: 'var(--warning-600)',
    bg: 'var(--warning-50)',
    title: '3. Ответственность пользователя',
    text: 'Вы обязаны убедиться, что выбрали правильный документ и параметры печати (цвет, двусторонность, число копий) до завершения оплаты.'
  },
  {
    icon: Server,
    color: 'var(--error-500)',
    bg: 'var(--error-50)',
    title: '4. Доступность сервиса',
    text: 'Мы стремимся к максимальной доступности, но PrintGo не несёт ответственности за временный простой киоска из‑за сбоев интернета, замятия бумаги или обслуживания оборудования.'
  }
];

const Terms = () => {
  return (
    <div style={{ padding: '2rem 1rem', maxWidth: 700, margin: '0 auto', width: '100%' }}>
      <div className="glass-panel animate-fade-in">
        <h1 className="text-2xl font-bold mb-2">Условия использования</h1>
        <p className="text-muted mb-6" style={{ lineHeight: 1.7 }}>
          Используя наши автоматизированные киоски печати и сервисы, вы соглашаетесь соблюдать следующие условия.
        </p>

        <div className="stagger-children" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {sections.map((s) => (
            <div key={s.title} style={{ padding: '1.25rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)', borderLeft: `3px solid ${s.color}` }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="stat-icon" style={{ background: s.bg, width: 32, height: 32 }}>
                  <s.icon size={16} style={{ color: s.color }} />
                </div>
                <h3 className="font-bold text-sm">{s.title}</h3>
              </div>
              <p className="text-sm text-muted" style={{ lineHeight: 1.7 }}>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Terms;
