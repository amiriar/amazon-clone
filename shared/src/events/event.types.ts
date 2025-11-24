export enum EventType {
  // User Events
  USER_CREATED = 'user.created',
  USER_UPDATED = 'user.updated',
  USER_DELETED = 'user.deleted',

  // Product Events
  PRODUCT_CREATED = 'product.created',
  PRODUCT_UPDATED = 'product.updated',
  PRODUCT_DELETED = 'product.deleted',
  PRODUCT_PRICE_CHANGED = 'product.price.changed',

  // Inventory Events
  INVENTORY_RESERVED = 'inventory.reserved',
  INVENTORY_RELEASED = 'inventory.released',
  INVENTORY_UPDATED = 'inventory.updated',
  INVENTORY_LOW_STOCK = 'inventory.low.stock',

  // Order Events
  ORDER_CREATED = 'order.created',
  ORDER_CANCELLED = 'order.cancelled',
  ORDER_COMPLETED = 'order.completed',
  ORDER_STATUS_CHANGED = 'order.status.changed',

  // Payment Events
  PAYMENT_INITIATED = 'payment.initiated',
  PAYMENT_SUCCEEDED = 'payment.succeeded',
  PAYMENT_FAILED = 'payment.failed',
  PAYMENT_REFUNDED = 'payment.refunded',

  // Notification Events
  NOTIFICATION_SENT = 'notification.sent',
  NOTIFICATION_FAILED = 'notification.failed',

  // Analytics Events
  ANALYTICS_EVENT = 'analytics.event',
}

export interface BaseEvent {
  eventId: string;
  eventType: EventType;
  timestamp: Date;
  source: string;
  correlationId?: string;
}

export interface UserCreatedEvent extends BaseEvent {
  eventType: EventType.USER_CREATED;
  payload: {
    userId: string;
    email: string;
    role: string;
  };
}

export interface ProductCreatedEvent extends BaseEvent {
  eventType: EventType.PRODUCT_CREATED;
  payload: {
    productId: string;
    name: string;
    category: string;
    price: number;
  };
}

export interface InventoryReservedEvent extends BaseEvent {
  eventType: EventType.INVENTORY_RESERVED;
  payload: {
    productId: string;
    quantity: number;
    orderId: string;
  };
}

export interface InventoryReleasedEvent extends BaseEvent {
  eventType: EventType.INVENTORY_RELEASED;
  payload: {
    productId: string;
    quantity: number;
    orderId: string;
    reason: string;
  };
}

export interface OrderCreatedEvent extends BaseEvent {
  eventType: EventType.ORDER_CREATED;
  payload: {
    orderId: string;
    userId: string;
    items: Array<{ productId: string; quantity: number; price: number }>;
    totalAmount: number;
  };
}

export interface PaymentSucceededEvent extends BaseEvent {
  eventType: EventType.PAYMENT_SUCCEEDED;
  payload: {
    paymentId: string;
    orderId: string;
    amount: number;
    provider: string;
  };
}

export interface PaymentFailedEvent extends BaseEvent {
  eventType: EventType.PAYMENT_FAILED;
  payload: {
    paymentId: string;
    orderId: string;
    amount: number;
    provider: string;
    reason: string;
  };
}

export type DomainEvent =
  | UserCreatedEvent
  | ProductCreatedEvent
  | InventoryReservedEvent
  | InventoryReleasedEvent
  | OrderCreatedEvent
  | PaymentSucceededEvent
  | PaymentFailedEvent;

