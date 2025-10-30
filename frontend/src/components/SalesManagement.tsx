import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface Product {
  id: number;
  name: string;
  sale_price: number;
  stock: number;
}

interface Customer {
  id: number;
  name: string;
}

interface Sale {
  id: number;
  product_id: number;
  customer_id: number;
  quantity: number;
  total_amount: number;
  sale_date: string;
}

interface SalesManagementProps {
  token: string;
}

const SalesManagement: React.FC<SalesManagementProps> = ({ token }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [formData, setFormData] = useState({
    product_id: '',
    customer_id: '',
    quantity: ''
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
      const [productsRes, customersRes, salesRes] = await Promise.all([
        axios.get('http://localhost:8000/products/', axiosConfig),
        axios.get('http://localhost:8000/customers/', axiosConfig),
        axios.get('http://localhost:8000/sales/', axiosConfig)
      ]);
      setProducts(productsRes.data);
      setCustomers(customersRes.data);
      setSales(salesRes.data);
    } catch (error) {
      setMessage('Error al cargar datos');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const selectedProduct = products.find(p => p.id === parseInt(formData.product_id));
      if (!selectedProduct) {
        setMessage('Producto no encontrado');
        return;
      }

      const saleData = {
        product_id: parseInt(formData.product_id),
        customer_id: parseInt(formData.customer_id),
        quantity: parseInt(formData.quantity),
        total_amount: selectedProduct.sale_price * parseInt(formData.quantity)
      };

      await axios.post('http://localhost:8000/sales/', saleData, axiosConfig);
      setMessage('Venta registrada exitosamente');
      setFormData({ product_id: '', customer_id: '', quantity: '' });
      fetchData();
    } catch (error) {
      setMessage('Error al registrar venta');
    }
  };

  const calculateTotal = () => {
    const selectedProduct = products.find(p => p.id === parseInt(formData.product_id));
    const quantity = parseInt(formData.quantity) || 0;
    return selectedProduct ? (selectedProduct.sale_price * quantity).toFixed(2) : '0.00';
  };

  return (
    <div>
      <h2>Registro de Ventas</h2>
      {message && <div className={message.includes('Error') ? 'error' : 'success'}>{message}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Producto:</label>
          <select
            value={formData.product_id}
            onChange={(e) => setFormData({...formData, product_id: e.target.value})}
            required
          >
            <option value="">Seleccionar producto</option>
            {products.map(product => (
              <option key={product.id} value={product.id}>
                {product.name} - ${product.sale_price} (Stock: {product.stock})
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Cliente:</label>
          <select
            value={formData.customer_id}
            onChange={(e) => setFormData({...formData, customer_id: e.target.value})}
            required
          >
            <option value="">Seleccionar cliente</option>
            {customers.map(customer => (
              <option key={customer.id} value={customer.id}>{customer.name}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Cantidad:</label>
          <input
            type="number"
            value={formData.quantity}
            onChange={(e) => setFormData({...formData, quantity: e.target.value})}
            required
            min="1"
          />
        </div>
        <div className="form-group">
          <label>Total: ${calculateTotal()}</label>
        </div>
        <button type="submit" className="btn">Registrar Venta</button>
      </form>

      <h3>Historial de Ventas</h3>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Producto</th>
            <th>Cliente</th>
            <th>Cantidad</th>
            <th>Total</th>
            <th>Fecha</th>
          </tr>
        </thead>
        <tbody>
          {sales.map(sale => {
            const product = products.find(p => p.id === sale.product_id);
            const customer = customers.find(c => c.id === sale.customer_id);
            return (
              <tr key={sale.id}>
                <td>{sale.id}</td>
                <td>{product?.name}</td>
                <td>{customer?.name}</td>
                <td>{sale.quantity}</td>
                <td>${sale.total_amount}</td>
                <td>{new Date(sale.sale_date).toLocaleDateString()}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default SalesManagement;