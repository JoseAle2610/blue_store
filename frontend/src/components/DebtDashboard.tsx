import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface CustomerDebt {
  customer_id: number;
  customer_name: string;
  total_debt: number;
}

interface DebtDashboardProps {
  token: string;
}

const DebtDashboard: React.FC<DebtDashboardProps> = ({ token }) => {
  const [debts, setDebts] = useState<CustomerDebt[]>([]);
  const [message, setMessage] = useState('');

  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  useEffect(() => {
    fetchDebts();
  }, []);

  const fetchDebts = async () => {
    try {
      const response = await axios.get('http://localhost:8000/dashboard/debt', axiosConfig);
      setDebts(response.data);
    } catch (error) {
      setMessage('Error al cargar deudas');
    }
  };

  const totalDebt = debts.reduce((sum, debt) => sum + debt.total_debt, 0);

  return (
    <div>
      <h2>Dashboard de Deudas de Clientes</h2>
      {message && <div className="error">{message}</div>}

      <div style={{ marginBottom: '20px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
        <h3>Resumen General</h3>
        <p><strong>Total de Deuda Acumulada:</strong> ${totalDebt.toFixed(2)}</p>
        <p><strong>Número de Clientes con Deuda:</strong> {debts.length}</p>
      </div>

      <h3>Detalle de Deudas por Cliente</h3>
      {debts.length === 0 ? (
        <p>No hay clientes con deudas pendientes.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID Cliente</th>
              <th>Nombre del Cliente</th>
              <th>Deuda Total</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {debts.map(debt => (
              <tr key={debt.customer_id}>
                <td>{debt.customer_id}</td>
                <td>{debt.customer_name}</td>
                <td>${debt.total_debt.toFixed(2)}</td>
                <td>
                  <span style={{
                    color: debt.total_debt > 1000 ? 'red' : debt.total_debt > 500 ? 'orange' : 'green',
                    fontWeight: 'bold'
                  }}>
                    {debt.total_debt > 1000 ? 'Alta' : debt.total_debt > 500 ? 'Media' : 'Baja'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div style={{ marginTop: '20px' }}>
        <button onClick={fetchDebts} className="btn">Actualizar Datos</button>
      </div>
    </div>
  );
};

export default DebtDashboard;