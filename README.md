# Telemedicine Platform

This is a full-stack telemedicine platform consisting of a backend API and a React frontend, designed to facilitate doctor-patient interactions including authentication via OTP, appointment scheduling, and multilingual support with voice commands.

---

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Setup Instructions](#setup-instructions)
  - [Environment Variables](#environment-variables)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Running the Application](#running-the-application)
  - [Development Mode](#development-mode)
  - [Production Mode](#production-mode)
- [Testing](#testing)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [License](#license)

---

## Features

- User authentication with OTP sent via SMS (simulated with console logging)
- Role-based appointment management (patient, doctor)
- JWT-based session management
- Multilingual frontend (English, Hindi, Tamil, Malayalam, Punjabi)
- Voice command input integration
- Progressive Web App (PWA) support with offline caching
- Dockerized backend, frontend, PostgreSQL, and Redis services
- Automated database migrations
- Comprehensive testing with Jest and Supertest

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or above recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)
- PostgreSQL 13 (managed via Docker)
- Redis (managed via Docker)

---

## Setup Instructions

### Environment Variables

Copy the example environment file and configure variables:

