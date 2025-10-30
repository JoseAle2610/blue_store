import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface Product {
  id: number;
  name: string;
  purchase_price: number;
  sale_price: number;
  stock: number;
}

interface ProductManagementProps {
  token: string;
}

const ProductManagement: React.FC<ProductManagementProps> = ({ token }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    purchase_price: '',
    sale_price: '',
    stock: ''
  });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState('');

  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:8000/products/', axiosConfig);
      setProducts(response.data);
    } catch (error) {
      setMessage('Error al cargar productos');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const productData = {
        name: formData.name,
        purchase_price: parseFloat(formData.purchase_price),
        sale_price: parseFloat(formData.sale_price),
        stock: parseInt(formData.stock)
      };

      if (editingId) {
        await axios.put(`http://localhost:8000/products/${editingId}`, productData, axiosConfig);
        setMessage('Producto actualizado exitosamente');
      } else {
        await axios.post('http://localhost:8000/products/', productData, axiosConfig);
        setMessage('Producto creado exitosamente');
      }

      setFormData({ name: '', purchase_price: '', sale_price: '', stock: '' });
      setEditingId(null);
      fetchProducts();
    } catch (error) {
      setMessage('Error al guardar producto');
    }
  };

  const handleEdit = (product: Product) => {
    setFormData({
      name: product.name,
      purchase_price: product.purchase_price.toString(),
      sale_price: product.sale_price.toString(),
      stock: product.stock.toString()
    });
    setEditingId(product.id);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Está seguro de eliminar este producto?')) {
      try {
        await axios.delete(`http://localhost:8000/products/${id}`, axiosConfig);
        setMessage('Producto eliminado exitosamente');
        fetchProducts();
      } catch (error) {
        setMessage('Error al eliminar producto');
      }
    }
  };

  const calculateRecommendedPrice = (purchasePrice: number) => {
    return (purchasePrice * 1.3).toFixed(2);
  };

  return (
    <div>
      <h2>Gestión de Productos</h2>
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
          <label>Precio de Compra:</label>
          <input
            type="number"
            step="0.01"
            value={formData.purchase_price}
            onChange={(e) => setFormData({...formData, purchase_price: e.target.value})}
            required
          />
        </div>
        <div className="form-group">
          <label>Precio de Venta Recomendado: {formData.purchase_price && `$${calculateRecommendedPrice(parseFloat(formData.purchase_price))}`}</label>
          <input
            type="number"
            step="0.01"
            value={formData.sale_price}
            onChange={(e) => setFormData({...formData, sale_price: e.target.value})}
            required
          />
        </div>
        <div className="form-group">
          <label>Stock:</label>
          <input
            type="number"
            value={formData.stock}
            onChange={(e) => setFormData({...formData, stock: e.target.value})}
            required
          />
        </div>
        <button type="submit" className="btn">{editingId ? 'Actualizar' : 'Crear'} Producto</button>
        {editingId && <button type="button" onClick={() => {setEditingId(null); setFormData({name: '', purchase_price: '', sale_price: '', stock: ''});}} className="btn">Cancelar</button>}
      </form>

      <h3>Lista de Productos</h3>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Precio Compra</th>
            <th>Precio Venta</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>${product.purchase_price}</td>
              <td>${product.sale_price}</td>
              <td>{product.stock}</td>
              <td>
                <button onClick={() => handleEdit(product)} className="btn">Editar</button>
                <button onClick={() => handleDelete(product.id)} className="btn btn-danger">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductManagement;