import React, { useState } from 'react';
import axios from 'axios';

interface LoginProps {
  onLogin: (token: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8000/auth/login', {
        username,
        password,
      }, {
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      });
      onLogin(response.data.access_token);
    } catch (err) {
      setError('Credenciales incorrectas');
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Sistema de Gestión de Tienda Online</h1>
        <h2>Iniciar Sesión</h2>
      </header>
      <main className="App-main">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Usuario:</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Contraseña:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <div className="error">{error}</div>}
          <button type="submit" className="btn">Iniciar Sesión</button>
        </form>
        <p><strong>Usuario por defecto:</strong> admin / admin123</p>
      </main>
    </div>
  );
};

export default Login;