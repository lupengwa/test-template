# Project Introduction

Welcome to the Web Starter Project! This document provides a high-level overview of the application, its architecture, and key features to help you get started quickly.

## 📖 Overview

This project is a production-ready template for building full-stack web applications. It provides a solid foundation with a modern technology stack, ensuring scalability, maintainability, and ease of development. The application is fully containerized, making it consistent across development and production environments.

## 🏗 Architecture

The application follows a standard client-server architecture:

- **Frontend**: A Single Page Application (SPA) built with React and TypeScript. It communicates with the backend API to fetch and display data.
- **Backend**: A RESTful API built with FastAPI (Python). It handles business logic, data validation, and serves data to the frontend.
- **Infrastructure**: Docker Compose is used to orchestrate the services. Nginx is used as a web server in the production setup.

## 🛠 Tech Stack

### Backend
- **FastAPI**: A modern, fast (high-performance) web framework for building APIs with Python.
- **Uvicorn**: An ASGI web server implementation for Python.
- **Pydantic**: Data validation and settings management using Python type hints.

### Frontend
- **React**: A JavaScript library for building user interfaces.
- **TypeScript**: A strongly typed programming language that builds on JavaScript.
- **Vite**: A build tool that aims to provide a faster and leaner development experience for modern web projects.
- **React Router**: Declarative routing for React applications.

### DevOps & Tools
- **Docker**: Platform for developing, shipping, and running applications in containers.
- **Nginx**: High-performance HTTP server and reverse proxy.

## ✨ Key Features

- **Health Check & Status**: The frontend includes a real-time status check that verifies connectivity with the backend API (`/health` endpoint).
- **Items Management**: A demonstration of CRUD (Create, Read, Update, Delete) operations for managing "Items", showcasing how to structure API routes and frontend components.
- **Hot Reloading**: Both frontend and backend support hot reloading in development mode for a smooth developer experience.

## 🚀 Getting Started

To get the application running immediately, ensure you have Docker installed and run:

```bash
docker compose up --build
```

For detailed setup instructions, including manual setup without Docker and development mode configurations, please refer to the [README.md](./README.md).
