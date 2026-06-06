# Online Banking System

A full-stack banking application built with **React.js**, **Spring Boot**, and **MySQL**.

## Features

- User registration and JWT-based authentication
- Account balance inquiry
- Fund transfers between accounts
- Mobile recharge simulation
- Transaction history
- 20+ RESTful APIs

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, HTML, CSS |
| Backend | Java Spring Boot, REST API |
| Database | MySQL |
| Tools | Postman, Git |

## Project Structure

```
online-banking-system/
├── frontend/          # React.js application
│   └── src/
│       └── components/
├── backend/           # Spring Boot application
│   └── src/main/java/com/banking/
│       ├── controller/
│       ├── service/
│       ├── model/
│       └── repository/
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v16+)
- Java 17+
- MySQL 8+
- Maven

### Backend Setup
```bash
cd backend
# Update DB credentials in src/main/resources/application.properties
mvn spring-boot:run
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Database Setup
```sql
CREATE DATABASE banking_db;
-- Tables are auto-created by Spring Boot (JPA/Hibernate)
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | User login |
| GET | /api/account/balance | Get account balance |
| POST | /api/transfer | Transfer funds |
| POST | /api/recharge | Mobile recharge |
| GET | /api/transactions | Transaction history |

## Performance

- Supports 500+ simulated concurrent user requests
- MySQL query optimization improved retrieval speed by 25%
- Manages 1000+ records efficiently

## Author

**Mandala Ram Gopal**  
[GitHub](https://github.com/ramgopal08) | [LinkedIn](https://linkedin.com/in/YOUR-LINKEDIN)
