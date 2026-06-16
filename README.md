# FinTrack API

FinTrack API is a personal finance management backend built with NestJS, Prisma, and PostgreSQL. The application allows users to manage wallets and track income and expense transactions securely using JWT authentication.

## Tech Stack

* NestJS
* TypeScript
* PostgreSQL
* Prisma ORM
* JWT Authentication
* Swagger
* Jest E2E Testing

---

## Architecture Pattern

This project uses a **Feature-Based Architecture**.

The application is organized into feature modules such as Auth, Users, Wallets, and Transactions. Each feature encapsulates its own controller, service, DTOs, and business logic, making the codebase easier to maintain and extend.

I chose this approach over organizing the project purely by technical layers (e.g. separate global folders for controllers, services, DTOs, and entities) because feature-based organization keeps related components together and makes the application easier to navigate and scale as new features are added.

Feature-Based Architecture is widely adopted in modern backend applications and is commonly considered a best practice for maintaining modularity and separation of concerns.

For the scope of this project, this approach provides a simple and practical structure while still maintaining good software design principles, without introducing additional complexity or unnecessary abstractions.

---


## Features

* User registration and login
* JWT-based authentication
* Wallet management
* Transaction management
* Automatic wallet balance updates
* Swagger API documentation
* E2E testing

---

## API Documentation

Swagger documentation is available at:

```text
http://localhost:3000/api
```

---

## E2E Testing

Implemented E2E tests to verify JWT authentication and protected routes.

Test scenarios:

* Register user
* Login user
* Retrieve JWT access token
* Reject requests without token
* Allow requests with valid JWT

Run E2E tests:

```bash
npm run test:e2e
```

---

## Installation

Install dependencies:

```bash
npm install
```

Create a `.env` file and configure the required environment variables:

```env
DATABASE_URL="<your_postgresql_connection_string>"

JWT_SECRET="<your_secret_key>"
JWT_EXPIRES_IN=1d
```
Run database migration:

```bash
npx prisma migrate dev
```

Generate Prisma Client:

```bash
npx prisma generate
```

Start the application:

```bash
npm run start:dev
```

---