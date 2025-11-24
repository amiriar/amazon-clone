# Amazon Clone - Enterprise Microservices Platform

A production-grade, microservices-based e-commerce platform built with NestJS, featuring advanced architecture patterns, full observability, and scalable design.

## 🏗️ Architecture

### Microservices

1. **API Gateway** (Port 3001/3002)
   - REST API proxy
   - GraphQL endpoint
   - Rate limiting
   - Request routing

2. **Auth Service** (Port 3003)
   - JWT authentication
   - RBAC authorization
   - Session management
   - User registration/login

3. **Users Service** (Port 3004)
   - User profile management
   - Clean Architecture pattern

4. **Product Service** (Port 3005)
   - Product catalog management
   - CQRS pattern
   - DDD (Domain-Driven Design)
   - MongoDB storage

5. **Inventory Service** (Port 3009)
   - Stock management
   - Reservation/release logic
   - Event-driven updates

6. **Order Service** (Port 3006)
   - Order management
   - Event Sourcing
   - CQRS pattern

7. **Payment Service** (Port 3007)
   - Payment processing
   - Saga orchestration pattern
   - Multiple payment providers (Stripe, Wallet, COD)

8. **Search Service** (Port 3008)
   - ElasticSearch integration
   - Full-text search
   - Autocomplete
   - Fuzzy matching

9. **Notification Service** (Port 3010)
   - Email notifications
   - SMS notifications (mock)
   - Adapter pattern

10. **Analytics Service** (Port 3011)
    - Event stream consumption
    - Business intelligence data

### Infrastructure

- **PostgreSQL**: Relational data storage
- **MongoDB**: Product catalog
- **Redis**: Caching layer
- **Kafka**: Event streaming
- **ElasticSearch**: Search indexing
- **MinIO**: Object storage (product images)

### Observability Stack

- **Prometheus**: Metrics collection
- **Grafana**: Dashboards and visualization
- **ELK Stack**: Log aggregation
  - ElasticSearch
  - Logstash
  - Kibana
- **OpenTelemetry**: Distributed tracing

## 🚀 Quick Start

### Prerequisites

- Docker & Docker Compose
- Node.js 20+ (for local development)
- 16GB+ RAM recommended

### Start the Platform

```bash
# Clone the repository
git clone <repository-url>
cd amazon

# Start all services
./scripts/start.sh

# Or manually
docker-compose up -d
```

### Seed Data

```bash
# Wait for services to be ready (about 1-2 minutes)
sleep 120

# Run seed script
node scripts/seed.js
```

### Access Services

- **API Gateway**: http://localhost:3001
- **GraphQL Playground**: http://localhost:3002
- **Grafana**: http://localhost:3000 (admin/admin123)
- **Kibana**: http://localhost:5601
- **Prometheus**: http://localhost:9090
- **MinIO Console**: http://localhost:9001 (minioadmin/minioadmin123)

## 📚 API Examples

### Register User

```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "roles": ["CUSTOMER"]
  }'
```

### Login

```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### Create Product

```bash
curl -X POST http://localhost:3001/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "name": "Product Name",
    "description": "Product description",
    "price": 99.99,
    "category": "Electronics",
    "tags": ["tag1", "tag2"],
    "stock": 100,
    "sku": "SKU-001"
  }'
```

### Search Products

```bash
curl "http://localhost:3001/api/search?q=laptop&page=1&limit=20"
```

### Create Order

```bash
curl -X POST http://localhost:3001/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "userId": "user-id",
    "items": [
      {
        "productId": "product-id",
        "quantity": 2,
        "price": 99.99
      }
    ]
  }'
```

## 🏛️ Architecture Patterns

### Clean Architecture
- Domain layer (entities, value objects)
- Application layer (use cases, services)
- Infrastructure layer (repositories, adapters)

### Hexagonal Architecture (Ports & Adapters)
- Ports: Interfaces defining contracts
- Adapters: Implementations of ports

### CQRS (Command Query Responsibility Segregation)
- Separate read and write models
- Optimized for each use case

### Event Sourcing
- Order service stores events
- Rebuild state from events

### Saga Pattern
- Payment orchestration
- Compensating transactions

### Strategy Pattern
- Multiple payment providers
- Factory method for provider selection

### Adapter Pattern
- ElasticSearch adapter
- Email/SMS adapters
- Redis cache adapter

## 🔒 Security

- JWT-based authentication
- RBAC authorization
- Rate limiting
- Input validation
- Sanitized logging
- API keys for internal services

## 📊 Monitoring & Observability

### Metrics
- Request duration
- Request count
- Error rates
- Database query duration
- Kafka consumer lag

### Dashboards
- API Gateway overview
- Microservice health
- Error rate heatmap
- Payment pipeline monitoring
- ElasticSearch performance
- Kafka throughput
- Database insights

## 🛠️ Development

### Local Development

```bash
# Install dependencies for a service
cd services/api-gateway
npm install

# Run in development mode
npm run start:dev
```

### Building Services

```bash
# Build a service
cd services/api-gateway
npm run build

# Build Docker image
docker build -t amazon-api-gateway .
```

## 📁 Project Structure

```
amazon/
├── services/              # Microservices
│   ├── api-gateway/
│   ├── auth-service/
│   ├── users-service/
│   ├── product-service/
│   ├── order-service/
│   ├── payment-service/
│   ├── search-service/
│   ├── inventory-service/
│   ├── notification-service/
│   └── analytics-service/
├── shared/                # Shared libraries
├── monitoring/            # Observability configs
│   ├── prometheus/
│   ├── grafana/
│   ├── logstash/
│   └── otel/
├── scripts/               # Utility scripts
└── docker-compose.yml     # Infrastructure orchestration
```

## 🧪 Testing

```bash
# Run tests for a service
cd services/api-gateway
npm test

# Run with coverage
npm run test:cov
```

## 🐛 Troubleshooting

### Services not starting
- Check Docker resources (RAM/CPU)
- Verify ports are not in use
- Check logs: `docker-compose logs <service-name>`

### Database connection issues
- Ensure PostgreSQL/MongoDB containers are healthy
- Check connection strings in .env files

### Kafka connection issues
- Wait for Zookeeper to be ready
- Check Kafka broker configuration

## 📝 License

MIT

## 🤝 Contributing

This is an enterprise-grade reference implementation. Contributions welcome!

