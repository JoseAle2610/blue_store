import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface Customer {
  id: number;
  name: string;
  debt: number;
}

interface Payment {
  id: number;
  customer_id: number;
  amount: number;
  payment_date: string;
  description: string;
}

interface PaymentManagementProps {
  token: string;
}

const PaymentManagement: React.FC<PaymentManagementProps> = ({ token }) => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [formData, setFormData] = useState({
    customer_id: '',
    amount: '',
    description: ''
  });
  const [message, setMessage] = useState('');

  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [customersRes, paymentsRes] = await Promise.all([
        axios.get('http://localhost:8000/customers/', axiosConfig),
        axios.get('http://localhost:8000/payments/', axiosConfig)
      ]);
      setCustomers(customersRes.data);
      setPayments(paymentsRes.data);
    } catch (error) {
      setMessage('Error al cargar datos');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const paymentData = {
        customer_id: parseInt(formData.customer_id),
        amount: parseFloat(formData.amount),
        description: formData.description
      };

      await axios.post('http://localhost:8000/payments/', paymentData, axiosConfig);
      setMessage('Pago registrado exitosamente');
      setFormData({ customer_id: '', amount: '', description: '' });
      fetchData();
    } catch (error) {
      setMessage('Error al registrar pago');
    }
  };

  return (
    <div>
      <h2>Registro de Pagos</h2>
      {message && <div className={message.includes('Error') ? 'error' : 'success'}>{message}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Cliente:</label>
          <select
            value={formData.customer_id}
            onChange={(e) => setFormData({...formData, customer_id: e.target.value})}
            required
          >
            <option value="">Seleccionar cliente</option>
            {customers.filter(c => c.debt > 0).map(customer => (
              <option key={customer.id} value={customer.id}>
                {customer.name} - Deuda: ${customer.debt}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Monto:</label>
          <input
            type="number"
            step="0.01"
            value={formData.amount}
            onChange={(e) => setFormData({...formData, amount: e.target.value})}
            required
          />
        </div>
        <div className="form-group">
          <label>Descripción:</label>
          <input
            type="text"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            required
          />
        </div>
        <button type="submit" className="btn">Registrar Pago</button>
      </form>

      <h3>Historial de Pagos</h3>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Cliente</th>
            <th>Monto</th>
            <th>Descripción</th>
            <th>Fecha</th>
          </tr>
        </thead>
        <tbody>
          {payments.map(payment => {
            const customer = customers.find(c => c.id === payment.customer_id);
            return (
              <tr key={payment.id}>
                <td>{payment.id}</td>
                <td>{customer?.name}</td>
                <td>${payment.amount}</td>
                <td>{payment.description}</td>
                <td>{new Date(payment.payment_date).toLocaleDateString()}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default PaymentManagement;