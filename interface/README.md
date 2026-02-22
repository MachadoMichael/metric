# METRIC ( Management Engine for Tickets, Reports, Insights & Control ) - Interface

React-based web interface for METRIC ( Management Engine for Tickets, Reports, Insights & Control ).

## Requirements

- Node.js 18+
- npm or yarn

## Setup

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

## API Connection

Update the API base URL in your `.env` file:

```
VITE_API_BASE_URL=http://127.0.0.1:5555
```

## Project Structure

```
src/
├── components/          # React components
├── pages/              # Page components
├── services/           # API service layer
├── hooks/              # Custom React hooks
├── styles/             # CSS/styling
└── App.jsx             # Main app component
```

## Features

- **Clients Management**: CRUD operations for clients
- **Employees Management**: CRUD operations for employees
- **Tickets Workflow**: Create, assign, and manage service tickets
- **Analytics Dashboard**: View productivity metrics and analytics
- **Responsive Design**: Mobile-friendly UI

## Swagger API Documentation

The backend API documentation is available at:
```
http://127.0.0.1:5555/docs
```