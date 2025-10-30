import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductManagement from './ProductManagement.tsx';
import CustomerManagement from './CustomerManagement.tsx';
import SalesManagement from './SalesManagement.tsx';
import PaymentManagement from './PaymentManagement.tsx';
import DebtDashboard from './DebtDashboard.tsx';

interface DashboardProps {
  token: string;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ token, onLogout }) => {
  const [activeTab, setActiveTab] = useState('products');

  const handleLogout = () => {
    onLogout();
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Sistema de Gestión de Tienda Online</h1>
        <button onClick={handleLogout} className="btn btn-danger">Cerrar Sesión</button>
      </header>
      <nav>
        <button onClick={() => setActiveTab('products')} className="btn">Productos</button>
        <button onClick={() => setActiveTab('customers')} className="btn">Clientes</button>
        <button onClick={() => setActiveTab('sales')} className="btn">Ventas</button>
        <button onClick={() => setActiveTab('payments')} className="btn">Pagos</button>
        <button onClick={() => setActiveTab('debts')} className="btn">Deudas</button>
      </nav>
      <main className="App-main">
        {activeTab === 'products' && <ProductManagement token={token} />}
        {activeTab === 'customers' && <CustomerManagement token={token} />}
        {activeTab === 'sales' && <SalesManagement token={token} />}
        {activeTab === 'payments' && <PaymentManagement token={token} />}
        {activeTab === 'debts' && <DebtDashboard token={token} />}
      </main>
    </div>
  );
};

export default Dashboard;