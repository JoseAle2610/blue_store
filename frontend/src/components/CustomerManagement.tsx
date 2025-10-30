import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  debt: number;
}

interface CustomerManagementProps {
  token: string;
}

const CustomerManagement: React.FC<CustomerManagementProps> = ({ token }) => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    debt: '0'
  });
  const [message, setMessage] = useState('');

  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await axios.get('http://localhost:8000/customers/', axiosConfig);
      setCustomers(response.data);
    } catch (error) {
      setMessage('Error al cargar clientes');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const customerData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        debt: parseFloat(formData.debt)
      };

      await axios.post('http://localhost:8000/customers/', customerData, axiosConfig);
      setMessage('Cliente creado exitosamente');
      setFormData({ name: '', email: '', phone: '', debt: '0' });
      fetchCustomers();
    } catch (error) {
      setMessage('Error al crear cliente');
    }
  };

  return (
    <div>
      <h2>Gestión de Clientes</h2>
      {message && <div className={message.includes('Error') ? 'error' : 'success'}>{message}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nombre:</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
        </div>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
        </div>
        <div className="form-group">
          <label>Teléfono:</label>
          <input
            type="text"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            required
          />
        </div>
        <button type="submit" className="btn">Crear Cliente</button>
      </form>

      <h3>Lista de Clientes</h3>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Teléfono</th>
            <th>Deuda</th>
          </tr>
        </thead>
        <tbody>
          {customers.map(customer => (
            <tr key={customer.id}>
              <td>{customer.id}</td>
              <td>{customer.name}</td>
              <td>{customer.email}</td>
              <td>{customer.phone}</td>
              <td>${customer.debt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerManagement;