# Event Schema Documentation

## Event Types

### User Events

#### USER_CREATED
```json
{
  "eventId": "string",
  "eventType": "user.created",
  "timestamp": "ISO8601",
  "source": "auth-service",
  "payload": {
    "userId": "string",
    "email": "string",
    "role": "CUSTOMER|ADMIN|SELLER"
  }
}
```

#### USER_UPDATED
```json
{
  "eventId": "string",
  "eventType": "user.updated",
  "timestamp": "ISO8601",
  "source": "users-service",
  "payload": {
    "userId": "string",
    "updates": {}
  }
}
```

### Product Events

#### PRODUCT_CREATED
```json
{
  "eventId": "string",
  "eventType": "product.created",
  "timestamp": "ISO8601",
  "source": "product-service",
  "payload": {
    "productId": "string",
    "name": "string",
    "category": "string",
    "price": "number"
  }
}
```

#### PRODUCT_UPDATED
```json
{
  "eventId": "string",
  "eventType": "product.updated",
  "timestamp": "ISO8601",
  "source": "product-service",
  "payload": {
    "productId": "string",
    "updates": {}
  }
}
```

### Inventory Events

#### INVENTORY_RESERVED
```json
{
  "eventId": "string",
  "eventType": "inventory.reserved",
  "timestamp": "ISO8601",
  "source": "inventory-service",
  "payload": {
    "productId": "string",
    "quantity": "number",
    "orderId": "string"
  }
}
```

#### INVENTORY_RELEASED
```json
{
  "eventId": "string",
  "eventType": "inventory.released",
  "timestamp": "ISO8601",
  "source": "inventory-service",
  "payload": {
    "productId": "string",
    "quantity": "number",
    "orderId": "string",
    "reason": "string"
  }
}
```

### Order Events

#### ORDER_CREATED
```json
{
  "eventId": "string",
  "eventType": "order.created",
  "timestamp": "ISO8601",
  "source": "order-service",
  "payload": {
    "orderId": "string",
    "userId": "string",
    "items": [
      {
        "productId": "string",
        "quantity": "number",
        "price": "number"
      }
    ],
    "totalAmount": "number"
  }
}
```

#### ORDER_CANCELLED
```json
{
  "eventId": "string",
  "eventType": "order.cancelled",
  "timestamp": "ISO8601",
  "source": "order-service",
  "payload": {
    "orderId": "string",
    "items": [
      {
        "productId": "string",
        "quantity": "number"
      }
    ]
  }
}
```

### Payment Events

#### PAYMENT_SUCCEEDED
```json
{
  "eventId": "string",
  "eventType": "payment.succeeded",
  "timestamp": "ISO8601",
  "source": "payment-service",
  "payload": {
    "paymentId": "string",
    "orderId": "string",
    "amount": "number",
    "provider": "STRIPE|WALLET|CASH_ON_DELIVERY"
  }
}
```

#### PAYMENT_FAILED
```json
{
  "eventId": "string",
  "eventType": "payment.failed",
  "timestamp": "ISO8601",
  "source": "payment-service",
  "payload": {
    "paymentId": "string",
    "orderId": "string",
    "amount": "number",
    "provider": "string",
    "reason": "string"
  }
}
```

## Event Consumers

### Inventory Service
- Consumes: `PRODUCT_CREATED`, `ORDER_CANCELLED`
- Actions: Initialize inventory, release reserved stock

### Search Service
- Consumes: `PRODUCT_CREATED`, `PRODUCT_UPDATED`, `PRODUCT_DELETED`
- Actions: Index/update/delete products in ElasticSearch

### Payment Service
- Consumes: `ORDER_CREATED`
- Actions: Initiate payment processing

### Order Service
- Consumes: `PAYMENT_SUCCEEDED`, `PAYMENT_FAILED`
- Actions: Update order status

### Notification Service
- Consumes: `ORDER_CREATED`, `ORDER_STATUS_CHANGED`, `PAYMENT_SUCCEEDED`
- Actions: Send email/SMS notifications

### Analytics Service
- Consumes: All events
- Actions: Store events for business intelligence

## Kafka Topics

Each event type maps to a Kafka topic with the same name. Topics are auto-created by Kafka.

## Event Ordering

Events are ordered within partitions. For events that require ordering:
- Use the same partition key (e.g., orderId)
- Ensure related events go to the same partition

## Event Idempotency

- Events include unique `eventId`
- Consumers should check for duplicate processing
- Use idempotent operations where possible

