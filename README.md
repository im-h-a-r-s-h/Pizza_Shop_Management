# Retail Ordering System - Pizza Shop Management

Retail Ordering System is a full-stack e-commerce application built for managing pizza orders and inventory. It provides user authentication, product management, shopping cart functionality, order processing, and comprehensive order tracking.

## Project Screenshots

Product Catalog
![Products](./screenshots/products.png)

Shopping Cart
![Cart](./screenshots/cart.png)

Order Management
![Orders](./screenshots/orders.png)

## Project Live Demo

Check out the live project: [Pizza Ordering System](https://your-deployment-url.com)

## 🛠️ Tech Stack Used:

**Backend:**
- **Java** – Core backend language
- **Spring Boot** – RESTful API framework
- **Spring Data JPA** – ORM for database operations
- **MySQL / MariaDB** – Relational database backend
- **Maven** – Dependency and build management
- **JWT** – Authentication token handling
- **Spring Security** – API authentication and authorization

**Frontend:**
- **React** – UI layer for the frontend
- **Vite** – Fast frontend build tool
- **React Router** – Client-side routing
- **Axios** – HTTP requests to the backend
- **CSS** – Styling and responsive design

## ✨ Key Features

- **User Authentication**: Register, login, and secure API access with JWT tokens.
- **Product Management**: Browse pizza products with detailed descriptions and pricing.
- **Shopping Cart**: Add items to cart, update quantities, and manage selections.
- **Order Processing**: Place orders, track order status, and view order history.
- **Inventory Management**: Manage product availability and stock levels.
- **Protected Routes**: Backend endpoints secured by authentication middleware.
- **Responsive Frontend**: Modern React app with clean UI and seamless navigation.

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/retail-ordering-system.git
cd retail-ordering-system
```

### 2. Install and configure backend

```bash
cd Backend/ordering
mvn clean install
```

Create a `Backend/ordering/src/main/resources/application.properties` file with:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/pizza_ordering
spring.datasource.username=root
spring.datasource.password=your_db_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
server.port=8080
```

### 3. Run the backend

```bash
mvn spring-boot:run
```

Backend will run on `http://localhost:8080`

### 4. Install frontend dependencies

```bash
cd Frontend/frontend
npm install
```

### 5. Run the frontend

```bash
npm run dev
```

Open the Vite URL shown in the terminal (usually `http://localhost:5173`).

## 🧩 Project Structure

**Backend (`Backend/ordering/`)**
- `src/main/java/com/pizza/ordering/`
  - `OrderingApplication.java` — Spring Boot entry point
  - `controller/` — REST API endpoints (Cart, Order, Product)
  - `service/` — Business logic layer
  - `repository/` — Data access layer (JPA repositories)
  - `entity/` — JPA entity models (Cart, OrderItem, Product)
  - `config/` — Spring configuration files
- `pom.xml` — Maven dependencies and build configuration

**Frontend (`Frontend/frontend/`)**
- `src/`
  - `components/` — React UI components (Products, Cart, Orders, Login, Register, Navbar)
  - `services/` — API integration (api.js)
  - `App.jsx` — Main application component
  - `main.jsx` — React entry point
- `public/` — Static assets
- `vite.config.js` — Vite configuration

## 📁 Environment Variables

**Backend** (`Backend/ordering/src/main/resources/application.properties`):

- `spring.datasource.url` — Database connection URL
- `spring.datasource.username` — Database username
- `spring.datasource.password` — Database password
- `server.port` — Backend server port (default: 8080)

**Frontend** (`Frontend/frontend/.env`):

- `VITE_API_URL` — Backend API base URL (example: `http://localhost:8080`)

## 💡 Usage

1. **Register/Login** – Create an account or sign in with existing credentials.
2. **Browse Products** – View available pizzas and other items.
3. **Add to Cart** – Select items and quantities, add to your shopping cart.
4. **Place Order** – Review cart and complete the checkout process.
5. **Track Orders** – View order history and current order status.

## 📋 API Endpoints

**Products**
- `GET /api/products` – Get all products
- `GET /api/products/{id}` – Get product by ID

**Cart**
- `POST /api/cart` – Add item to cart
- `GET /api/cart` – Get cart items
- `DELETE /api/cart/{id}` – Remove item from cart

**Orders**
- `POST /api/orders` – Create new order
- `GET /api/orders` – Get user's orders
- `GET /api/orders/{id}` – Get order details

## 🙌 Contribution

Contributions are welcome. Open an issue or submit a pull request with improvements, bug fixes, or new features.

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.
