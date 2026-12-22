# Employee Directory

A full-stack employee directory built with React and ASP.NET Core. The React frontend displays employee records returned by a REST API, with CORS and Vite proxy configuration for local development.

## Features

- View an employee directory with names, departments, and employee IDs
- Loading, empty, and error states in the React interface
- REST API endpoints for retrieving and managing employees
- CORS support for the Vite development server
- In-memory employee storage for quick local development

## Tech Stack

### Frontend

- React 19
- Vite 8
- Axios
- CSS

### Backend

- ASP.NET Core 9
- ASP.NET Core Web API
- OpenAPI

## Project Structure

```text
Asp.net Core - React - Employee/
|-- EmployeeApp/
|   |-- EmployeeApp.sln
|   `-- EmployeeAPI/
|       |-- Controllers/
|       |   `-- EmployeeController.cs
|       |-- Models/
|       |   `-- Employee.cs
|       `-- Program.cs
`-- EmployeeApp-ui/
    |-- src/
    |   |-- App.jsx
    |   |-- App.css
    |   `-- main.jsx
    `-- vite.config.js
```

## Getting Started

### Prerequisites

- .NET 9 SDK
- Node.js 20 or later
- npm

### 1. Start the ASP.NET Core API

```powershell
cd EmployeeApp\EmployeeAPI
dotnet restore
dotnet run --launch-profile http
```

The API will be available at `http://localhost:5111`.

### 2. Start the React frontend

Open a second terminal:

```powershell
cd EmployeeApp-ui
npm install
npm run dev
```

Open `http://localhost:5173`.

The frontend sends `/api` requests to the API through the Vite proxy configured in `EmployeeApp-ui/vite.config.js`.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/Employee` | Returns all employees |
| `POST` | `/api/Employee` | Adds an employee |
| `DELETE` | `/api/Employee/{id}` | Deletes an employee by ID |

Example POST request body:

```json
{
  "name": "Alex Taylor",
  "department": "Engineering"
}
```

## Data Storage

The API currently stores employees in a static in-memory list. Data is reset whenever the API process restarts. A database-backed repository can be added later for persistent storage.

## Available Frontend Commands

Run these commands from `EmployeeApp-ui`:

```powershell
npm run dev
npm run build
npm run lint
npm run preview
```
