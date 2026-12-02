import React, { useState, useEffect } from 'react';
import { Building2, MonitorSmartphone, Users, IndianRupee } from 'lucide-react';
import { api } from '../context/AuthContext';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalCompanies: 0,
    totalMachines: 0,
    totalUsers: 0,
    totalRevenue: 0,
  });
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [statsRes, jobsRes] = await Promise.all([
          api.get('/admin/stats'),
          api.get('/jobs')
        ]);
        setStats(statsRes.data.data);
        setJobs(jobsRes.data.jobs || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Не удалось загрузить данные — войдите как суперадмин.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h1>Панель суперадмина</h1>
      <p className="subtitle">Обзор всей SaaS-платформы PrintGo</p>
      
      {error && (
        <div style={{ padding: '12px', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: '8px', marginBottom: '24px' }}>
          {error}
        </div>
      )}

      <div className="stats-grid">
        <div className="glass-panel stat-card">
          <div className="stat-header">
            Общая выручка
            <div className="icon-wrapper"><IndianRupee size={20} /></div>
          </div>
          <div className="stat-value">₹{stats.totalRevenue.toLocaleString()}</div>
        </div>
        
        <div className="glass-panel stat-card">
          <div className="stat-header">
            Активные компании (франчайзи)
            <div className="icon-wrapper"><Building2 size={20} /></div>
          </div>
          <div className="stat-value">{stats.totalCompanies}</div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-header">
            Развёрнутые киоски
            <div className="icon-wrapper"><MonitorSmartphone size={20} /></div>
          </div>
          <div className="stat-value">{stats.totalMachines}</div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-header">
            Зарегистрированные пользователи
            <div className="icon-wrapper"><Users size={20} /></div>
          </div>
          <div className="stat-value">{stats.totalUsers}</div>
        </div>
      </div>

      <div className="glass-panel">
        <h2 style={{ marginBottom: '16px', fontSize: '1.25rem' }}>Недавние задания и возвраты</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID задания</th>
                <th>Статус</th>
                <th>Сумма</th>
                <th>Действие</th>
              </tr>
            </thead>
            <tbody>
              {jobs.slice(0, 10).map((job) => (
                <tr key={job.id}>
                  <td>{job.shortId}</td>
                  <td>
                    <span className={`badge ${job.status === 'FAILED' ? 'danger' : job.status === 'COMPLETED' ? 'success' : ''}`} 
                          style={job.status === 'REFUNDED' ? { background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' } : {}}>
                      {job.status}
                    </span>
                  </td>
                  <td>₹{job.cost.toFixed(2)}</td>
                  <td>
                    {job.status === 'FAILED' && (
                      <button 
                        onClick={async () => {
                          if(window.confirm(`Выполнить мгновенный возврат Cashfree на ₹${job.cost}?`)) {
                            try {
                              await api.post(`/payments/refund/${job.shortId}`);
                              alert('Возврат выполнен!');
                              setJobs(jobs.map(j => j.id === job.id ? { ...j, status: 'REFUNDED' } : j));
                            } catch(e) {
                              alert('Ошибка: ' + (e.response?.data?.message || e.message));
                            }
                          }
                        }}
                        style={{ background: '#ef4444', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                      >
                        Вернуть клиенту
                      </button>
                    )}
                    {job.status !== 'FAILED' && '-'}
                  </td>
                </tr>
              ))}
              {jobs.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', padding: '1rem' }}>Нет недавних заданий</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
