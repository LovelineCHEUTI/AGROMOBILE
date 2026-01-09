# TERRABIA Backend

This is the backend for the TERRABIA multi-vendor agricultural marketplace.

## Getting Started

### Prerequisites

- Node.js
- PostgreSQL

### Installation

1. Clone the repository.
2. Navigate to the `backend` directory: `cd backend`
3. Install the dependencies: `npm install`
4. Create a `.env` file in the `backend` directory by copying the `.env.example` file: `cp .env.example .env`
5. Update the `.env` file with your PostgreSQL connection details and a JWT secret.
6. Set up your PostgreSQL database and make sure the credentials in your `.env` file are correct.

### Running the Application

- To start the server and automatically create the database tables, run: `npm start`

**Note:** The `sequelize.sync()` method used in this project is suitable for development environments. For production, it is highly recommended to use a proper database migration system like `sequelize-cli` to manage schema changes.
