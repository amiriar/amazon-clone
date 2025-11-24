#!/bin/bash

echo "🚀 Starting Amazon Clone Microservices Platform..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Start infrastructure services first
echo "📦 Starting infrastructure services..."
docker-compose up -d postgres mongodb redis zookeeper kafka elasticsearch minio

# Wait for infrastructure to be ready
echo "⏳ Waiting for infrastructure services to be ready..."
sleep 30

# Start observability stack
echo "📊 Starting observability stack..."
docker-compose up -d prometheus grafana logstash kibana otel-collector

# Wait a bit more
sleep 10

# Start all microservices
echo "🔧 Starting microservices..."
docker-compose up -d

echo "✅ All services started!"
echo ""
echo "📋 Service URLs:"
echo "  - API Gateway: http://localhost:3001"
echo "  - GraphQL: http://localhost:3002"
echo "  - Grafana: http://localhost:3000 (admin/admin123)"
echo "  - Kibana: http://localhost:5601"
echo "  - Prometheus: http://localhost:9090"
echo "  - MinIO Console: http://localhost:9001"
echo ""
echo "Run 'docker-compose logs -f' to view logs"

