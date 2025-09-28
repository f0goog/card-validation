# Validate Card API – Quick Start

A **NestJS API** for validating credit cards using **Luhn algorithm** and expiration date checks.
The project is fully **Dockerized** and ready for development and testing.

---

## Setup

Clone the repository and prepare environment variables:

```bash
git clone https://github.com/f0goog/card-validation.git
cd validate-card-api
cp .env.example .env
```

---

## Start Application

Build and run the application with Docker Compose:

```bash
docker-compose up --build
```

The API will be available at [http://localhost:3000](http://localhost:3000).

---

## Testing

Run **unit tests**:

```bash
npm run test
```

Run **end-to-end tests**:

```bash
npm run test:e2e
```

