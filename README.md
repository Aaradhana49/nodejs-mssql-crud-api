# Node.js CRUD API with MSSQL Server

This project is a simple yet robust CRUD (Create, Read, Update, Delete) API built with Node.js, Express.js, and Microsoft SQL Server. It serves as a foundational template for building RESTful services.

## Features

-   **Create**: Add a new user to the database.
-   **Read**: Retrieve a list of all users or a single user by ID.
-   **Update**: Modify an existing user's details.
-   **Delete**: Remove a user from the database.
-   **Validation**: Includes input validation for creating and updating users.
-   **Environment-based Configuration**: Securely manages database credentials using a `.env` file.

## Technology Stack

-   **Backend**: Node.js
-   **Framework**: Express.js
-   **Database**: Microsoft SQL Server (MSSQL)
-   **Database Driver**: `mssql`
-   **Validation**: `express-validator`
-   **Environment Variables**: `dotenv`

## Prerequisites

Before you begin, ensure you have the following installed:
-   [Node.js](https://nodejs.org/en/) (v14 or later)
-   [Microsoft SQL Server](https://www.microsoft.com/en-us/sql-server/sql-server-downloads) (Developer or Express Edition)
-   A database management tool like [SSMS](https://docs.microsoft.com/en-us/sql/ssms/download-sql-server-management-studio-ssms) or [Azure Data Studio](https://docs.microsoft.com/en-us/sql/azure-data-studio/download-azure-data-studio).

## Setup and Installation

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/your-repository-name.git](https://github.com/your-username/your-repository-name.git)
    cd your-repository-name
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Database Setup:**
    -   Connect to your MSSQL instance.
    -   Run the SQL script located in `database_setup.sql` (or provide the script here) to create the `NodeJscCrudDB` database and the `Users` table.

4.  **Environment Variables:**
    -   Create a `.env` file in the root of the project.
    -   Copy the contents of `.env.example` (if you have one) or use the template below and fill in your database credentials.
    ```ini
    # Server Configuration
    PORT=3000

    # MS SQL Server Configuration
    DB_SERVER=(localdb)\\MSSQLLocalDB
    DB_DATABASE=NodeJscCrudDB
    DB_USER=
    DB_PASSWORD=
    ```

5.  **Run the application:**
    ```bash
    npm run dev
    ```
    The server will start on `http://localhost:3000`.

## API Endpoints

The base URL for all endpoints is `/users`.

| Method | Endpoint      | Description          | Request Body Example                              |
| :----- | :------------ | :------------------- | :------------------------------------------------ |
| `POST` | `/`           | Create a new user    | `{ "name": "John Doe", "email": "john@doe.com" }` |
| `GET`  | `/`           | Get all users        | (None)                                            |
| `GET`  | `/:id`        | Get a user by ID     | (None)                                            |
| `PUT`  | `/:id`        | Update a user by ID  | `{ "name": "John Smith", "email": "john@smith.com" }` |
| `DELETE`| `/:id`       | Delete a user by ID  | (None)                                            |
