// Graceful observability setup - works even if packages aren't installed
let NodeSDK: any;
let getNodeAutoInstrumentations: any;
let OTLPTraceExporter: any;
let Resource: any;
let SemanticResourceAttributes: any;
let PrometheusExporter: any;
let MeterProvider: any;

try {
  NodeSDK = require('@opentelemetry/sdk-node').NodeSDK;
  getNodeAutoInstrumentations = require('@opentelemetry/auto-instrumentations-node').getNodeAutoInstrumentations;
  OTLPTraceExporter = require('@opentelemetry/exporter-otlp-grpc').OTLPTraceExporter;
  Resource = require('@opentelemetry/resources').Resource;
  SemanticResourceAttributes = require('@opentelemetry/semantic-conventions').SemanticResourceAttributes;
  PrometheusExporter = require('@opentelemetry/exporter-prometheus').PrometheusExporter;
  MeterProvider = require('@opentelemetry/sdk-metrics').MeterProvider;
} catch (error) {
  console.warn('OpenTelemetry packages not found. Observability features disabled.');
}

export function initializeTracing(serviceName: string, otlpEndpoint?: string): any {
  if (!NodeSDK) {
    return { start: () => {}, shutdown: () => Promise.resolve() };
  }

  const sdk = new NodeSDK({
    resource: new Resource({
      [SemanticResourceAttributes.SERVICE_NAME]: serviceName,
      [SemanticResourceAttributes.SERVICE_VERSION]: '1.0.0',
    }),
    traceExporter: otlpEndpoint
      ? new OTLPTraceExporter({
          url: otlpEndpoint,
        })
      : undefined,
    instrumentations: [getNodeAutoInstrumentations()],
  });

  return sdk;
}

export function initializeMetrics(serviceName: string): any {
  if (!MeterProvider) {
    return { shutdown: () => Promise.resolve() };
  }

  const exporter = new PrometheusExporter({
    port: 8888,
  });

  const meterProvider = new MeterProvider({
    resource: new Resource({
      [SemanticResourceAttributes.SERVICE_NAME]: serviceName,
    }),
  });

  return meterProvider;
}

