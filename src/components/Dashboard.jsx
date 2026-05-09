import { useState, useEffect } from 'react';
import { getTransactions, addTransaction, deleteTransaction, logoutUser } from '../services/localStorage';
import './Dashboard.css';

export function Dashboard({ user, onLogout }) {
  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState({ type: 'income', amount: '', description: '' });
  const [alert, setAlert] = useState('');
  const [currentPage, setCurrentPage] = useState('transactions');

  // Cargar transacciones del usuario
  useEffect(() => {
    const userTransactions = getTransactions(user.id);
    setTransactions(userTransactions);
  }, [user.id]);

  const total = transactions.reduce((acc, t) => t.type === 'income' ? acc + t.amount : acc - t.amount, 0);
  const income = transactions.filter(t => t.type === 'income').reduce((a, t) => a + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((a, t) => a + t.amount, 0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = parseFloat(form.amount);
    if (isNaN(amount) || amount <= 0) {
      setAlert('Ingresa un monto válido.');
      return;
    }
    try {
      const newTransaction = addTransaction(user.id, {
        ...form,
        amount,
        date: new Date().toLocaleDateString(),
      });
      setTransactions([...transactions, newTransaction]);
      setForm({ ...form, amount: '', description: '' });
      setAlert('');
    } catch (err) {
      setAlert('Error al agregar la transacción');
    }
  };

  const handleDeleteTransaction = (id) => {
    try {
      deleteTransaction(id);
      setTransactions(transactions.filter(t => t.id !== id));
    } catch (err) {
      setAlert('Error al eliminar la transacción');
    }
  };

  const handleLogout = () => {
    logoutUser();
    onLogout();
  };

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <div className="nav-left">
          <h1>💰 FinanzasApp</h1>
        </div>
        <div className="nav-right">
          <span className="user-info">Hola, {user?.email}</span>
          <button onClick={handleLogout} className="logout-btn">Cerrar sesión</button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="sidebar">
          <button 
            className={`nav-button ${currentPage === 'transactions' ? 'active' : ''}`}
            onClick={() => setCurrentPage('transactions')}
          >
            📊 Transacciones
          </button>
          <button 
            className={`nav-button ${currentPage === 'estrategias' ? 'active' : ''}`}
            onClick={() => setCurrentPage('estrategias')}
          >
            🎯 Estrategias
          </button>
          <button 
            className={`nav-button ${currentPage === 'analisis' ? 'active' : ''}`}
            onClick={() => setCurrentPage('analisis')}
          >
            📈 Análisis
          </button>
        </div>

        <div className="main-content">
          {currentPage === 'transactions' && (
            <div className="transactions-section">
              <h2>Registrar Transacción</h2>
              <form onSubmit={handleSubmit} className="form">
                <select name="type" value={form.type} onChange={handleChange}>
                  <option value="income">Ingreso</option>
                  <option value="expense">Gasto</option>
                </select>
                <input
                  type="number"
                  name="amount"
                  placeholder="Monto"
                  value={form.amount}
                  onChange={handleChange}
                  step="0.01"
                />
                <input
                  type="text"
                  name="description"
                  placeholder="Descripción"
                  value={form.description}
                  onChange={handleChange}
                />
                <button type="submit">Agregar</button>
              </form>

              {alert && <div className="alert">{alert}</div>}
              {total < 0 && <div className="alert warning">⚠️ ¡Cuidado! Tu balance es negativo: ${total.toFixed(2)}</div>}

              <h3>Resumen Financiero</h3>
              <div className="summary">
                <div className="summary-card total">
                  <span className="label">Balance Total</span>
                  <span className="value">${total.toFixed(2)}</span>
                </div>
                <div className="summary-card income">
                  <span className="label">Ingresos</span>
                  <span className="value">${income.toFixed(2)}</span>
                </div>
                <div className="summary-card expense">
                  <span className="label">Gastos</span>
                  <span className="value">${expenses.toFixed(2)}</span>
                </div>
              </div>

              <h3>Historial de Transacciones</h3>
              <ul className="transactions-list">
                {transactions.length === 0 ? (
                  <li className="empty">No hay transacciones registradas</li>
                ) : (
                  transactions.map(t => (
                    <li key={t.id} className={`transaction-item ${t.type}`}>
                      <div className="transaction-info">
                        <span className="amount">{t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}</span>
                        <div className="transaction-details">
                          <span className="description">{t.description}</span>
                          <span className="date">{t.date}</span>
                        </div>
                      </div>
                      <button onClick={() => handleDeleteTransaction(t.id)} className="delete-btn">×</button>
                    </li>
                  ))
                )}
              </ul>
            </div>
          )}

          {currentPage === 'estrategias' && (
            <div className="estrategias-section">
              <h2>🎯 Estrategias para Mejorar tus Finanzas</h2>
              <div className="strategies-list">
                <div className="strategy-card">
                  <h4>💳 Automatiza tus Ahorros</h4>
                  <p>Programa transferencias automáticas a una cuenta de ahorro cada mes. Esto asegura que ahorres de manera consistente sin tener que recordarlo.</p>
                </div>
                <div className="strategy-card">
                  <h4>🔍 Revisa tus Suscripciones</h4>
                  <p>Elimina las suscripciones que no uses. Muchas personas pagan por servicios que han olvidado.</p>
                </div>
                <div className="strategy-card">
                  <h4>📋 Presupuesto Mensual</h4>
                  <p>Establece un presupuesto para cada categoría de gasto y síguelo. Esto te ayudará a controlar tus gastos.</p>
                </div>
                <div className="strategy-card">
                  <h4>💼 Busca Ingresos Extras</h4>
                  <p>Considera freelancing, ventas de artículos, o pequeños proyectos paralelos para aumentar tus ingresos.</p>
                </div>
                <div className="strategy-card">
                  <h4>📚 Educación Financiera</h4>
                  <p>Invierte tiempo en aprender sobre finanzas personales, inversiones y cómo hacer crecer tu dinero.</p>
                </div>
                <div className="strategy-card">
                  <h4>🎯 Establece Metas</h4>
                  <p>Define metas financieras claras (ahorro, deuda, inversión) y trabaja sistemáticamente para alcanzarlas.</p>
                </div>
              </div>
            </div>
          )}

          {currentPage === 'analisis' && (
            <div className="analisis-section">
              <h2>📈 Análisis Financiero</h2>
              <div className="analisis-content">
                <div className="stat">
                  <h4>Total de Transacciones</h4>
                  <p>{transactions.length}</p>
                </div>
                <div className="stat">
                  <h4>Ratio Ingreso/Gasto</h4>
                  <p>{expenses > 0 ? (income / expenses).toFixed(2) : 'N/A'}</p>
                </div>
                <div className="stat">
                  <h4>Porcentaje de Ahorro</h4>
                  <p>{income > 0 ? ((total / income) * 100).toFixed(1) : 0}%</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
