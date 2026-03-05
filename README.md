# Full-Stack REST API Project

A complete full-stack application structure using React, Node.js, Express, and PostgreSQL.

## Structure

- `/backend`: Node.js + Express API
- `/frontend`: React Frontend (Tailwind CSS)
- `docker-compose.yml`: Docker orchestration

## Getting Started

### Prerequisites

- Node.js & npm
- PostgreSQL (or Docker)

### Installation

1. **Backend**:

   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Update .env with your DB credentials
   npm run migrate
   npm run seed
   npm run dev
   ```

2. **Frontend**:
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   npm start
   ```

### Using Docker

```bash
docker-compose up -d
```
