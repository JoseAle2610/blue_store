# Sistema de Gestión de Tienda Online

Este es un sistema completo de gestión para una tienda online desarrollado con FastAPI (backend) y React con TypeScript (frontend), utilizando SQLite como base de datos.

## Características Principales

- ✅ Inicio de sesión como administrador
- ✅ Registro y gestión de productos
- ✅ Registro de compras de productos
- ✅ Configuración automática de precios de venta (30% de margen sobre precio de compra)
- ✅ Registro de ventas con actualización automática de stock y deuda de clientes
- ✅ Registro de clientes
- ✅ Registro de pagos con reducción automática de deudas
- ✅ Dashboard con visualización de deudas de clientes

## Tecnologías Utilizadas

- **Backend**: FastAPI, SQLAlchemy, SQLite, Python
- **Frontend**: React, TypeScript, Axios
- **Base de Datos**: SQLite
- **Autenticación**: JWT (JSON Web Tokens)
- **Estilos**: CSS personalizado

## Estructura del Proyecto

```
blue_store/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py          # API principal de FastAPI
│   │   ├── database.py      # Configuración de base de datos
│   │   ├── models.py        # Modelos SQLAlchemy
│   │   ├── schemas.py       # Esquemas Pydantic
│   │   ├── crud.py          # Operaciones CRUD
│   │   └── auth.py          # Autenticación JWT
│   ├── requirements.txt     # Dependencias Python
│   ├── init_db.py          # Script de inicialización de BD
│   └── .eslintrc.json      # Configuración ESLint
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── ProductManagement.tsx
│   │   │   ├── CustomerManagement.tsx
│   │   │   ├── SalesManagement.tsx
│   │   │   ├── PaymentManagement.tsx
│   │   │   └── DebtDashboard.tsx
│   │   ├── App.tsx
│   │   ├── App.css
│   │   └── index.tsx
│   ├── package.json
│   └── .eslintrc.json
└── README.md
```

## Instalación y Configuración

### Backend

1. Navegar al directorio backend:
   ```bash
   cd backend
   ```

2. Instalar dependencias:
   ```bash
   pip install -r requirements.txt
   ```

3. Inicializar la base de datos:
   ```bash
   python init_db.py
   ```

4. Ejecutar el servidor:
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

### Frontend

1. Navegar al directorio frontend:
   ```bash
   cd frontend
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Ejecutar la aplicación:
   ```bash
   npm start
   ```

## Uso del Sistema

### Credenciales de Acceso
- **Usuario**: admin
- **Contraseña**: admin123

### Funcionalidades

1. **Gestión de Productos**:
   - Crear nuevos productos con precio de compra
   - Sistema automático de recomendación de precio de venta (30% de margen)
   - Actualización de stock
   - Edición y eliminación de productos

2. **Gestión de Clientes**:
   - Registro de nuevos clientes
   - Visualización de lista de clientes con información de contacto

3. **Registro de Ventas**:
   - Selección de producto y cliente
   - Cálculo automático del total
   - Actualización automática del stock
   - Registro automático de deuda del cliente

4. **Registro de Pagos**:
   - Registro de pagos de clientes
   - Reducción automática de deudas
   - Historial de pagos

5. **Dashboard de Deudas**:
   - Visualización de deudas por cliente
   - Resumen general de deudas
   - Clasificación por nivel de deuda

## API Endpoints

### Autenticación
- `POST /auth/login` - Inicio de sesión

### Productos
- `GET /products/` - Listar productos
- `POST /products/` - Crear producto
- `PUT /products/{id}` - Actualizar producto
- `DELETE /products/{id}` - Eliminar producto

### Clientes
- `GET /customers/` - Listar clientes
- `POST /customers/` - Crear cliente

### Ventas
- `GET /sales/` - Listar ventas
- `POST /sales/` - Registrar venta

### Pagos
- `GET /payments/` - Listar pagos
- `POST /payments/` - Registrar pago

### Dashboard
- `GET /dashboard/debt` - Obtener resumen de deudas

## Base de Datos

El sistema utiliza SQLite con las siguientes tablas:

- `admin_users`: Usuarios administradores
- `products`: Productos con precios y stock
- `customers`: Información de clientes y deudas
- `purchases`: Registro de compras (para futuras expansiones)
- `sales`: Registro de ventas realizadas
- `payments`: Registro de pagos realizados

## Desarrollo y Mejoras Futuras

- Implementar validaciones más robustas
- Agregar reportes y estadísticas
- Implementar notificaciones
- Agregar más roles de usuario
- Implementar backup automático de base de datos
- Agregar tests unitarios y de integración

## Licencia

Este proyecto es de uso educativo y puede ser modificado según las necesidades específicas.