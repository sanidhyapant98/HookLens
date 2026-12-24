# CONTEXT.md — HookLens

## 1. Project Overview

**HookLens** is a webhook management and event delivery platform that allows developers to register webhook endpoints, generate events, automatically deliver events to external applications, and monitor delivery attempts.

The platform aims to solve a common problem in distributed systems: reliably delivering events between independent applications when receiving services may be unavailable, slow, or return errors.

Think of HookLens as a simplified webhook delivery infrastructure platform.

### Problem Statement

Consider an e-commerce application where placing an order triggers multiple operations:

- Payment processing.
- Inventory updates.
- Email notifications.
- Shipping notifications.

Instead of tightly coupling these services, the application can communicate through webhooks.

However, webhook delivery is not always reliable. The receiving application might be unavailable, return an HTTP error, or take too long to respond.

HookLens addresses these problems by providing:

- Centralized webhook endpoint management.
- Event generation and delivery.
- Automatic retry mechanisms.
- Delivery tracking and history.
- Failure monitoring.
- Manual event replay.

### Primary Goal

Build a backend-focused application that demonstrates practical knowledge of:

- REST API development.
- Database design.
- Asynchronous processing.
- Background jobs.
- HTTP communication.
- Retry strategies.
- Fault tolerance.
- Idempotency.
- Event-driven architecture.
- Distributed systems fundamentals.

---

## 2. Technology Stack

### Frontend
- React.js
- JavaScript / TypeScript
- Axios or Fetch API
- React Router
- Tailwind CSS

### Backend
- Node.js
- Express.js
- TypeScript
- REST APIs

### Database
- MongoDB
- Mongoose

### Background Processing
- BullMQ (planned)
- Redis (planned)

### Development Tools
- Git and GitHub
- Postman
- Docker
- Docker Compose

### Future Infrastructure
- AWS
- Amazon EC2
- Amazon ECR
- GitHub Actions
- Nginx
- Cloud monitoring and logging

**Note:** The initial version should work locally without requiring cloud infrastructure.

---

## 3. Core Features

### 3.1 Authentication

Developers should be able to:

- Register an account.
- Log in.
- Log out.
- Access protected APIs.
- Manage their own webhook endpoints and events.

Authentication will use JWT-based authentication.

### 3.2 Webhook Endpoint Management

Developers should be able to register external URLs where events will be delivered.

Example:

`https://example.com/webhook`

Each endpoint should contain:

- Unique endpoint ID.
- User ID.
- Endpoint URL.
- Endpoint description/name.
- Secret key.
- Enabled/disabled status.
- Created timestamp.

Supported operations:

- Create endpoint.
- View endpoints.
- Update endpoint.
- Delete endpoint.
- Enable or disable endpoint.

### 3.3 Event Creation

Developers should be able to generate custom events.

Example:

```json
{
  "event": "order.created",
  "data": {
    "orderId": "ORD101",
    "amount": 1500
  }
}
```

An event should contain:

- Unique event ID.
- Event type.
- Event payload.
- Associated endpoint.
- Creation timestamp.
- Current delivery status.

### 3.4 Webhook Event Delivery

When an event is generated, HookLens should send an HTTP POST request to its associated endpoint.

The request should contain:

- Event ID.
- Event type.
- Event payload.
- Timestamp.
- Webhook signature (after signature implementation).

The receiving server's HTTP response should be captured and stored.

### 3.5 Retry Mechanism

Webhook delivery may fail for several reasons:

- Receiving server is unavailable.
- Connection timeout.
- HTTP 500 response.
- Network failure.

HookLens should automatically retry failed deliveries.

Initial implementation:
- Configurable maximum retry attempts.
- Configurable retry delay.
- Retry failed deliveries.
- Update delivery status after each attempt.

Advanced implementation:
- Exponential backoff.
- Background job processing.
- Delayed retry scheduling.
- Dead-letter handling for exhausted events.

### 3.6 Delivery Logs

Every delivery attempt should be recorded.

Information to capture:

- Attempt number.
- HTTP request details.
- HTTP response status.
- Response body (with size limits).
- Error message.
- Request duration.
- Attempt timestamp.
- Delivery outcome.

### 3.7 Event History

Developers should be able to:

- View all generated events.
- View individual event details.
- Filter events by status.
- View associated delivery attempts.
- Identify failed deliveries.
- Replay events manually.

### 3.8 Delivery Status

An event can have the following statuses:

| Status | Meaning |
|---|---|
| PENDING | Waiting for delivery |
| PROCESSING | Delivery currently in progress |
| DELIVERED | Successfully delivered |
| RETRYING | Waiting for another attempt |
| FAILED | All delivery attempts exhausted |

---

## 4. System Architecture

### High-Level Architecture

```text
              React Frontend
                    |
                    |
               REST APIs
                    |
                    v
             Express Backend
                    |
          +---------+---------+
          |         |         |
          v         v         v
       Auth     Endpoint    Event
      Service   Service    Service
          |         |         |
          +---------+---------+
                    |
                    v
                 MongoDB
                    |
                    |
              Event Creation
                    |
                    v
              Job Processing
                    |
                    v
               Redis Queue
                 (BullMQ)
                    |
                    v
             Delivery Worker
                    |
                    v
             HTTP POST Request
                    |
                    v
          External Webhook URL
                    |
                    v
            Capture Response
                    |
                    v
             MongoDB Logs
                    |
                    v
              React Dashboard
```

**Architecture progression:**

The initial MVP can use a simple delivery service with asynchronous execution and MongoDB persistence.

BullMQ and Redis will be introduced when implementing reliable background processing.

The goal is to evolve the application incrementally rather than introduce unnecessary infrastructure from day one.

---

## 5. Database Design

The initial database will contain four primary collections.

### 5.1 users

Stores developer account information.

```json
{
  "_id": "user_id",
  "name": "Developer",
  "email": "developer@example.com",
  "password": "hashed_password",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### 5.2 webhookEndpoints

Stores registered webhook endpoints.

```json
{
  "_id": "endpoint_id",
  "userId": "user_id",
  "name": "Order Webhook",
  "url": "https://example.com/webhook",
  "secret": "encrypted_or_protected_secret",
  "isActive": true,
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### 5.3 events

Stores generated webhook events.

```json
{
  "_id": "event_id",
  "userId": "user_id",
  "endpointId": "endpoint_id",
  "eventType": "order.created",
  "payload": {
    "orderId": "ORD101",
    "amount": 1500
  },
  "status": "PENDING",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### 5.4 deliveryAttempts

Stores individual delivery attempts.

```json
{
  "_id": "attempt_id",
  "eventId": "event_id",
  "attemptNumber": 1,
  "status": "FAILED",
  "httpStatusCode": 500,
  "responseBody": "Internal Server Error",
  "errorMessage": null,
  "durationMs": 1200,
  "attemptedAt": "timestamp"
}
```

### Database Relationships

- One user can own multiple webhook endpoints.
- One user can generate multiple events.
- One webhook endpoint can receive multiple events.
- One event can have multiple delivery attempts.
- Each delivery attempt belongs to one event.

**Important:** MongoDB references should be used to associate these documents. Indexes should be introduced for frequently queried fields such as userId, endpointId, eventId, status, and createdAt.

---

## 6. API Design

All APIs should follow REST conventions.

### Authentication

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register developer |
| POST | /api/auth/login | Login developer |
| GET | /api/auth/me | Get current user |

### Webhook Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/endpoints | Create endpoint |
| GET | /api/endpoints | Get user's endpoints |
| GET | /api/endpoints/:id | Get endpoint details |
| PATCH | /api/endpoints/:id | Update endpoint |
| DELETE | /api/endpoints/:id | Delete endpoint |

### Events

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/events | Create event |
| GET | /api/events | List user's events |
| GET | /api/events/:id | Get event details |
| POST | /api/events/:id/replay | Manually replay event |

### Delivery Attempts

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/events/:id/attempts | Get delivery history |
| GET | /api/attempts/:id | Get individual attempt |

---

## 7. Important Engineering Concepts

These concepts will be introduced progressively.

### 7.1 Asynchronous Processing

Webhook delivery should not block the event creation API while waiting for external servers.

The API should persist the event and arrange for its delivery separately.

### 7.2 Background Job Processing

A worker should process delivery jobs independently of the main API server.

BullMQ and Redis will be used for:

- Job scheduling.
- Delayed retries.
- Job processing.
- Retry management.
- Worker execution.

### 7.3 Exponential Backoff

Instead of retrying immediately, increase the waiting time between attempts.

Example:

| Attempt | Retry delay |
|---|---|
| 1 | 2 seconds |
| 2 | 4 seconds |
| 3 | 8 seconds |
| 4 | 16 seconds |

### 7.4 Idempotency

The same event might be delivered multiple times.

A receiving application should be able to recognize duplicate events and avoid performing the same business operation repeatedly.

HookLens should provide a stable event ID that receiving applications can use as an idempotency key.

### 7.5 HMAC Signature Verification

HookLens should sign outgoing webhook payloads using HMAC-SHA256.

The receiving application can verify the signature to ensure the request originated from a trusted sender and that the payload has not been modified.

### 7.6 Delivery State Management

An event's state must be updated consistently throughout its delivery lifecycle.

For example:

```text
PENDING
   |
   v
PROCESSING
   |
   +------> DELIVERED
   |
   +------> RETRYING
                  |
                  v
              PROCESSING
                  |
                  +------> DELIVERED
                  |
                  +------> FAILED
```

### 7.7 At-Least-Once Delivery

The system should aim for at-least-once delivery.

This means an event may be delivered more than once, but the system should make reasonable efforts not to lose accepted events.

Exactly-once delivery across independent HTTP systems cannot simply be guaranteed. Idempotency and careful state management help control duplicate processing.

### 7.8 Reliable Job Scheduling

A database update and queue insertion are separate operations.

This creates a potential failure window where an event is saved but its job is never queued.

A future improvement will introduce the Transactional Outbox Pattern to make event scheduling more reliable.

---

## 8. Security Considerations

- Hash user passwords using bcrypt or Argon2.
- Protect private APIs using JWT authentication.
- Validate all incoming request payloads.
- Restrict endpoint management to endpoint owners.
- Protect webhook secrets.
- Sign outgoing webhook requests using HMAC.
- Apply request timeouts.
- Limit response body sizes.
- Add API rate limiting.
- Prevent SSRF (Server-Side Request Forgery) when accepting user-provided webhook URLs.
- Block access to localhost, private IP ranges, link-local addresses, and cloud metadata endpoints.
- Revalidate DNS and resolved IP addresses when delivering webhooks.
- Never expose sensitive secrets in logs.

SSRF protection is particularly important because HookLens sends HTTP requests to URLs supplied by users.

---

## 9. Frontend Modules

### Dashboard
- Total events.
- Successful deliveries.
- Failed deliveries.
- Pending deliveries.
- Delivery success rate.

### Endpoint Management
- Register endpoint.
- View endpoints.
- Edit endpoint.
- Enable/disable endpoint.
- Delete endpoint.

### Event Management
- Create event.
- Select destination endpoint.
- View event history.
- Filter events by status.

### Delivery Details
- View request details.
- View response details.
- View individual attempts.
- View retry history.
- Manually replay an event.

---

## 10. Testing Strategy

### Unit Testing
- Authentication logic.
- Endpoint validation.
- Event creation.
- Retry delay calculation.
- Signature generation and verification.
- Delivery status transitions.

### Integration Testing
- Authentication APIs.
- Endpoint CRUD APIs.
- Event creation and persistence.
- Delivery worker.
- Retry processing.
- Delivery attempt logging.

### Failure Scenario Testing

Simulate:
- Receiver returns HTTP 500.
- Receiver returns HTTP 400.
- Receiver is unavailable.
- Request times out.
- Worker crashes during processing.
- Duplicate delivery jobs are processed.
- Server crashes after external delivery but before database status update.

### Performance Testing

Measure:
- Event creation latency.
- Delivery processing throughput.
- Average delivery duration.
- Retry processing overhead.
- API response times.

Performance claims should be based on repeatable measurements, not estimates.

---

## 11. Deployment Strategy

### Local Development

Run:
- React frontend.
- Express backend.
- MongoDB.
- Redis (when BullMQ is introduced).

Docker Compose will eventually manage the local services.

### Cloud Deployment

Planned AWS architecture:

```text
              Internet
                  |
                  v
               Nginx
                  |
                  v
             EC2 Instance
                  |
          +-------+-------+
          |               |
          v               v
      API Server     Delivery Worker
          |               |
          +-------+-------+
                  |
          +-------+-------+
          |               |
          v               v
        MongoDB          Redis
```

The final database and Redis hosting options will be decided before production deployment.

---

## 12. Project Success Criteria

The initial MVP will be considered complete when:

- Developers can register and log in.
- Developers can register webhook endpoints.
- Developers can generate events.
- Events can be delivered to external HTTP endpoints.
- Failed deliveries are detected.
- Failed deliveries are retried.
- Every delivery attempt is logged.
- Developers can inspect event history.
- Developers can manually replay failed events.
- Users cannot access another user's resources.

The advanced version should additionally demonstrate:

- Background workers.
- Exponential backoff.
- HMAC signatures.
- Idempotency.
- SSRF protection.
- Reliable event scheduling.
- Delivery analytics.
- Dockerized deployment.
- Automated CI/CD.

---

## 13. Development Principles

1. Build the application incrementally.
2. Understand each component before introducing the next.
3. Keep business logic separate from route handlers.
4. Validate incoming requests.
5. Handle errors centrally.
6. Keep API and worker responsibilities separate.
7. Design database indexes based on query patterns.
8. Never claim reliability without testing failure scenarios.
9. Measure performance before and after optimization.
10. Prioritize correctness and reliability over unnecessary complexity.

**Primary objective:** Build a working webhook delivery platform that demonstrates real-world backend engineering and distributed systems concepts.