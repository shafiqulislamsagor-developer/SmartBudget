# SmartBudget

A personal finance tracker for recording income and expenses, setting savings goals and seeing where the money goes.

**[Live demo](https://smart-budget-sigma.vercel.app)**

## Features

- Add income and expense transactions by category
- Set savings goals and track progress against your balance
- Compare total income and expenses on a summary chart
- REST API with registration, login and transaction CRUD, documented in Swagger

## Project status

The frontend keeps its data in the browser's `localStorage` and is not connected to the API yet. The login and register pages are UI only. The API's transaction routes do not require a token yet, so don't expose the backend publicly with real data.

## Tech stack

| Part | Built with |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS 4, Radix UI, Recharts |
| Backend | NestJS 11, MongoDB with Mongoose, JWT, bcrypt, Swagger |

## Getting started

You need Node.js 20.19+ or 22.12+, and a MongoDB database for the backend.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

Create `backend/.env`:

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Long random string used to sign login tokens |
| `PORT` | Optional, defaults to `3000` |

```bash
cd backend
npm install
npm run start:dev
```

The Swagger docs are then at `http://localhost:3000/api`.

## API

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/auth/register` | Create an account |
| `POST` | `/auth/login` | Log in and receive a JWT |
| `GET` | `/transactions` | List transactions, newest first |
| `POST` | `/transactions` | Create a transaction |
| `GET` | `/transactions/:id` | Get one transaction |
| `PUT` | `/transactions/:id` | Update a transaction |
| `DELETE` | `/transactions/:id` | Delete a transaction |

## Tests

```bash
cd backend
npm test
```
