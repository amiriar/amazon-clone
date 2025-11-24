# Architecture Documentation

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                      API Gateway (REST + GraphQL)            │
│                         Port: 3001/3002                      │
└────────────────────────────┬──────────────────────────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│ Auth Service │    │ Users Service│    │Product Service│
│   Port 3003  │    │   Port 3004  │    │   Port 3005   │
└──────────────┘    └──────────────┘    └──────────────┘
        │                    │                    │
        ▼                    ▼                    ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│Order Service │    │Payment Service│   │Search Service │
│  Port 3006   │    │   Port 3007   │   │   Port 3008   │
└──────────────┘    └──────────────┘    └──────────────┘
        │                    │                    │
        ▼                    ▼                    ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│Inventory Svc │    │Notification  │    │Analytics Svc │
│  Port 3009   │    │   Port 3010   │    │   Port 3011   │
└──────────────┘    └──────────────┘    └──────────────┘
```

## Communication Patterns

### Synchronous Communication
- HTTP/REST for direct service-to-service calls
- gRPC (can be implemented) for high-performance internal calls

### Asynchronous Communication
- **Kafka** for event-driven architecture
- Event bus pattern for decoupled services

## Event Flow Example: Order Creation

```
1. User creates order via API Gateway
   ↓
2. Order Service creates order
   ↓
3. Publishes ORDER_CREATED event to Kafka
   ↓
4. Inventory Service consumes event → reserves inventory
   ↓
5. Payment Service consumes event → processes payment
   ↓
6. Payment Service publishes PAYMENT_SUCCEEDED/FAILED
   ↓
7. Order Service updates order status
   ↓
8. Notification Service sends confirmation email
   ↓
9. Analytics Service records event for BI
```

## Database Strategy

- **PostgreSQL**: Transactional data (Orders, Payments, Users, Inventory)
- **MongoDB**: Product catalog (flexible schema)
- **Redis**: Caching layer
- **ElasticSearch**: Search indexing
- **MinIO**: Object storage (images)

## Design Patterns Implemented

### 1. Clean Architecture
- **Domain Layer**: Entities, Value Objects, Domain Events
- **Application Layer**: Use Cases, Application Services
- **Infrastructure Layer**: Repositories, Adapters, External Services

### 2. Hexagonal Architecture (Ports & Adapters)
- **Ports**: Interfaces (IUserRepository, IPaymentProvider)
- **Adapters**: Implementations (UserRepository, StripeProvider)

### 3. CQRS (Command Query Responsibility Segregation)
- **Commands**: CreateOrderCommand, UpdateProductCommand
- **Queries**: GetOrderQuery, ListProductsQuery
- Separate read/write models

### 4. Event Sourcing
- Order Service stores events in event store
- Can rebuild order state from events

### 5. Saga Pattern
- Payment orchestration
- Compensating transactions on failure

### 6. Strategy Pattern
- Payment providers (Stripe, Wallet, COD)
- Factory method for provider selection

### 7. Adapter Pattern
- ElasticSearch adapter
- Email/SMS adapters
- Redis cache adapter

### 8. Repository Pattern
- Data access abstraction
- Domain-driven repositories

### 9. Observer Pattern
- Event bus for system-wide events
- Kafka consumers observe events

## Service Responsibilities

### API Gateway
- Request routing
- Rate limiting
- Authentication/Authorization
- Request/Response transformation

### Auth Service
- User authentication (JWT)
- Authorization (RBAC)
- Session management
- Token validation

### Product Service
- Product CRUD operations
- Category management
- Image uploads
- CQRS implementation

### Order Service
- Order creation
- Order status management
- Event sourcing
- Order history

### Payment Service
- Payment processing
- Multiple payment providers
- Saga orchestration
- Refund handling

### Inventory Service
- Stock management
- Reservation/release
- Low stock alerts
- Event-driven updates

### Search Service
- Full-text search
- Autocomplete
- Fuzzy matching
- Incremental indexing

### Notification Service
- Email notifications
- SMS notifications
- Template management
- Delivery tracking

### Analytics Service
- Event collection
- Business intelligence
- Metrics aggregation
- Reporting

## Security Architecture

- **Authentication**: JWT tokens
- **Authorization**: Role-Based Access Control (RBAC)
- **Rate Limiting**: Per-IP and per-user limits
- **Input Validation**: Class-validator
- **Sanitized Logging**: Sensitive data redaction
- **API Keys**: Internal service communication

## Observability

### Metrics
- Request duration (histograms)
- Request count (counters)
- Error rates
- Database query duration
- Kafka consumer lag

### Tracing
- OpenTelemetry instrumentation
- Distributed tracing across services
- Context propagation

### Logging
- Structured logging
- Centralized log aggregation (ELK)
- Log levels and filtering

### Dashboards
- Grafana dashboards for:
  - Service health
  - Error rates
  - Performance metrics
  - Business metrics

## Scalability Considerations

- **Horizontal Scaling**: Stateless services
- **Database Sharding**: Can be implemented
- **Caching**: Redis for frequently accessed data
- **Load Balancing**: Can be added at API Gateway
- **Message Queue**: Kafka for async processing
- **CDN**: For static assets (can be added)

## Deployment Strategy

- **Containerization**: Docker for all services
- **Orchestration**: Docker Compose (can upgrade to Kubernetes)
- **Multi-stage Builds**: Optimized Docker images
- **Health Checks**: Built into all services
- **Graceful Shutdown**: Implemented in NestJS

## Future Enhancements

- Kubernetes deployment manifests
- Service mesh (Istio/Linkerd)
- API versioning
- GraphQL subscriptions
- WebSocket support
- Advanced caching strategies
- Database replication
- Multi-region deployment

