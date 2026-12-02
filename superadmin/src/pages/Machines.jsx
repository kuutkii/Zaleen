import React, { useState, useEffect } from 'react';
import { api } from '../context/AuthContext';
import { Key } from 'lucide-react';

export default function Machines() {
  const [machines, setMachines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMachines = async () => {
      try {
        const res = await api.get('/admin/machines');
        setMachines(res.data.data.machines);
      } catch (error) {
        console.error('Failed to fetch machines', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMachines();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'ACTIVE': return <span className="badge success">АКТИВНА</span>;
      case 'INACTIVE': return <span className="badge danger" style={{ background: 'rgba(255,255,255,0.1)', color: '#94a3b8' }}>НЕАКТИВНА</span>;
      case 'MAINTENANCE': return <span className="badge" style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>ОБСЛУЖИВАНИЕ</span>;
      default: return <span className="badge">{status}</span>;
    }
  };

  const getHealthBadge = (health) => {
    if (health === 'ONLINE' || health === 'OK') return <span className="badge success">Исправна</span>;
    if (health === 'PAPER_OUT') return <span className="badge" style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>Нет бумаги</span>;
    if (health === 'ERROR' || health === 'OFFLINE') return <span className="badge danger">{health}</span>;
    return <span className="badge">{health}</span>;
  };

  return (
    <div className="glass-panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1>Машины</h1>
          <p className="subtitle" style={{ marginBottom: 0 }}>Обзор всех развёрнутых киосков.</p>
        </div>
        <button style={{ background: 'var(--accent)', color: 'white', border: 'none', padding: '10px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '500' }}>
          + Добавить машину
        </button>
      </div>

      <div className="table-container">
        {loading ? (
          <p>Загрузка машин...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Название</th>
                <th>Компания</th>
                <th>Локация</th>
                <th>Секретный ключ</th>
                <th>Статус аккаунта</th>
                <th>Состояние железа</th>
              </tr>
            </thead>
            <tbody>
              {machines.map(machine => (
                <tr key={machine.id}>
                  <td style={{ fontWeight: '500' }}>{machine.name}</td>
                  <td>{machine.company?.name || 'Не назначена'}</td>
                  <td>{machine.location || 'Неизвестно'}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'monospace', color: 'var(--accent)' }}>
                      <Key size={14} />
                      {machine.machineKey.substring(0, 8)}...
                    </div>
                  </td>
                  <td>{getStatusBadge(machine.status)}</td>
                  <td>{getHealthBadge(machine.healthStatus)}</td>
                </tr>
              ))}
              {machines.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-secondary)' }}>Машины не добавлены.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
