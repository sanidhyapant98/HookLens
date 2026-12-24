# TASKS.md — HookLens Development Roadmap

## Project Status

**Current Phase:** Phase 2 — Webhook Endpoint Management

**Overall Progress:** 20%

---

# Phase 0: Project Initialization

- [x] Create GitHub repository.
- [x] Initialize React frontend.
- [x] Initialize Node.js + Express backend.
- [x] Configure TypeScript in backend.
- [x] Configure environment variables using dotenv.
- [x] Install and configure MongoDB.
- [x] Connect backend to MongoDB using Mongoose.
- [x] Create initial folder structure.
- [x] Configure CORS.
- [x] Create a basic health-check API.
- [x] Test backend APIs using Postman.
- [x] Create initial README.md.

**Milestone:** Frontend, backend, and database should run locally.

---

# Phase 1: Backend Fundamentals and Authentication

## 1.1 Backend Structure

- [x] Create routes directory.
- [x] Create controllers directory.
- [x] Create services directory.
- [x] Create models directory.
- [x] Create middleware directory.
- [x] Create utils directory.
- [x] Configure centralized error handling.
- [x] Configure request validation.
- [x] Implement consistent API response structure.

## 1.2 User Authentication

- [x] Create User model.
- [x] Implement user registration.
- [x] Hash passwords using bcrypt or Argon2.
- [x] Implement login.
- [x] Generate JWT access tokens.
- [x] Implement authentication middleware.
- [x] Implement protected routes.
- [x] Implement current-user API.
- [x] Implement logout/token invalidation strategy.
- [x] Test authentication APIs.

**Milestone:** Users can register, log in, and access protected APIs.

---

# Phase 2: Webhook Endpoint Management

## 2.1 Database

- [ ] Design WebhookEndpoint model.
- [ ] Define user relationship.
- [ ] Add endpoint name.
- [ ] Add endpoint URL.
- [ ] Add secret key.
- [ ] Add active/inactive status.
- [ ] Add timestamps.
- [ ] Add appropriate indexes.

## 2.2 APIs

- [ ] POST /api/endpoints
- [ ] GET /api/endpoints
- [ ] GET /api/endpoints/:id
- [ ] PATCH /api/endpoints/:id
- [ ] DELETE /api/endpoints/:id

## 2.3 Validation and Security

- [ ] Validate endpoint URLs.
- [ ] Ensure endpoints belong to authenticated users.
- [ ] Prevent unauthorized endpoint modifications.
- [ ] Implement SSRF protection.
- [ ] Prevent access to private and internal IP ranges.
- [ ] Protect endpoint secrets.

**Milestone:** Developers can securely manage webhook endpoints.

---

# Phase 3: Event Management

## 3.1 Database

- [ ] Design Event model.
- [ ] Add userId.
- [ ] Add endpointId.
- [ ] Add eventType.
- [ ] Add event payload.
- [ ] Add delivery status.
- [ ] Add timestamps.
- [ ] Add appropriate indexes.

## 3.2 Event APIs

- [ ] POST /api/events
- [ ] GET /api/events
- [ ] GET /api/events/:id
- [ ] Implement event filtering.
- [ ] Implement pagination.
- [ ] Validate event payloads.
- [ ] Associate events with endpoints.
- [ ] Ensure users can access only their own events.

## 3.3 Event Creation Logic

- [ ] Accept custom event types.
- [ ] Accept JSON payloads.
- [ ] Generate unique event IDs.
- [ ] Persist events in MongoDB.
- [ ] Initially mark events as PENDING.

**Milestone:** Developers can generate and view webhook events.

---

# Phase 4: Webhook Delivery Engine

This is the most important phase of the initial backend.

## 4.1 Basic HTTP Delivery

- [ ] Create webhook delivery service.
- [ ] Fetch associated endpoint details.
- [ ] Send HTTP POST requests.
- [ ] Send event payload.
- [ ] Include event ID in request headers.
- [ ] Handle successful HTTP responses.
- [ ] Handle failed HTTP responses.
- [ ] Configure request timeouts.
- [ ] Measure request duration.

## 4.2 Delivery State Management

- [ ] Implement PENDING state.
- [ ] Implement PROCESSING state.
- [ ] Implement DELIVERED state.
- [ ] Implement RETRYING state.
- [ ] Implement FAILED state.
- [ ] Implement valid state transitions.
- [ ] Prevent invalid state updates.

## 4.3 Delivery Logs

- [ ] Create DeliveryAttempt model.
- [ ] Record attempt number.
- [ ] Record HTTP status code.
- [ ] Record response body with size limits.
- [ ] Record error messages.
- [ ] Record request duration.
- [ ] Record attempt timestamp.
- [ ] Associate attempts with events.

**Milestone:** Events can reach external endpoints and every delivery attempt is recorded.

---

# Phase 5: Retry Mechanism

## 5.1 Basic Retry Logic

- [ ] Implement maximum retry attempts.
- [ ] Implement retry counter.
- [ ] Retry failed deliveries.
- [ ] Add retry delay.
- [ ] Update event status.
- [ ] Stop retrying after maximum attempts.

## 5.2 Failure Handling

- [ ] Handle connection failures.
- [ ] Handle request timeouts.
- [ ] Handle HTTP 500 errors.
- [ ] Handle HTTP 429 responses.
- [ ] Define which HTTP errors are retryable.
- [ ] Handle permanent client errors appropriately.

## 5.3 Exponential Backoff

- [ ] Implement exponential backoff formula.
- [ ] Add configurable base delay.
- [ ] Add maximum retry delay.
- [ ] Introduce jitter to prevent synchronized retries.
- [ ] Test retry scheduling.

**Milestone:** Failed webhook deliveries are automatically retried using controlled retry policies.

---

# Phase 6: Background Job Processing

## 6.1 Redis Setup

- [ ] Install Redis locally.
- [ ] Understand Redis fundamentals.
- [ ] Connect backend to Redis.
- [ ] Configure Redis environment variables.

## 6.2 BullMQ Integration

- [ ] Install BullMQ.
- [ ] Create webhook delivery queue.
- [ ] Create job producer.
- [ ] Create delivery worker.
- [ ] Add event delivery jobs to the queue.
- [ ] Configure retry policies.
- [ ] Configure delayed jobs.
- [ ] Configure job concurrency.
- [ ] Handle failed jobs.
- [ ] Configure graceful worker shutdown.

## 6.3 Worker Reliability

- [ ] Separate API server and worker processes.
- [ ] Prevent duplicate job execution from causing inconsistent state.
- [ ] Implement job-level idempotency.
- [ ] Handle worker crashes.
- [ ] Handle stalled jobs.
- [ ] Test worker restart scenarios.

**Milestone:** Webhook deliveries are processed asynchronously through background workers.

---

# Phase 7: Advanced Reliability and Distributed Systems

## 7.1 Idempotency

- [ ] Understand duplicate event delivery.
- [ ] Generate stable event IDs.
- [ ] Add idempotency keys to outgoing requests.
- [ ] Understand at-least-once delivery.
- [ ] Implement deduplication support where applicable.
- [ ] Test duplicate delivery scenarios.

## 7.2 HMAC Signature Verification

- [ ] Understand HMAC.
- [ ] Implement HMAC-SHA256 signing.
- [ ] Add signature headers.
- [ ] Implement signature verification example.
- [ ] Test payload tampering scenarios.

## 7.3 Reliable Event Processing

- [ ] Understand the Transactional Outbox Pattern.
- [ ] Design outbox collection.
- [ ] Persist events and outbox records reliably.
- [ ] Implement outbox polling or dispatching.
- [ ] Prevent duplicate job creation.
- [ ] Test crash scenarios.

## 7.4 Additional Reliability Features

- [ ] Implement manual event replay.
- [ ] Implement dead-letter handling.
- [ ] Add configurable retry policies per endpoint.
- [ ] Add event filtering.
- [ ] Add delivery concurrency limits per endpoint.

**Milestone:** HookLens demonstrates practical distributed systems and fault-tolerance concepts.

---

# Phase 8: Frontend Development

## 8.1 Authentication UI

- [ ] Create registration page.
- [ ] Create login page.
- [ ] Implement authentication state.
- [ ] Implement protected frontend routes.

## 8.2 Dashboard

- [ ] Create dashboard layout.
- [ ] Display total events.
- [ ] Display successful deliveries.
- [ ] Display failed deliveries.
- [ ] Display pending deliveries.
- [ ] Display delivery success rate.

## 8.3 Endpoint Management

- [ ] Create endpoint registration form.
- [ ] Display registered endpoints.
- [ ] Implement endpoint editing.
- [ ] Implement endpoint deletion.
- [ ] Implement enable/disable functionality.

## 8.4 Event Management

- [ ] Create event creation interface.
- [ ] Allow endpoint selection.
- [ ] Allow custom event types.
- [ ] Allow JSON payload input.
- [ ] Display event history.
- [ ] Implement status filters.
- [ ] Implement pagination.

## 8.5 Delivery Monitoring

- [ ] Create event details page.
- [ ] Display delivery attempts.
- [ ] Display HTTP response codes.
- [ ] Display response duration.
- [ ] Display failure messages.
- [ ] Display retry history.
- [ ] Implement manual replay button.

**Milestone:** Developers can manage and monitor their webhook deliveries through the dashboard.

---

# Phase 9: Testing and Optimization

## 9.1 Testing

- [ ] Write unit tests.
- [ ] Test authentication.
- [ ] Test endpoint management.
- [ ] Test event creation.
- [ ] Test delivery logic.
- [ ] Test retry logic.
- [ ] Test signature generation.
- [ ] Test idempotency.
- [ ] Write API integration tests.
- [ ] Test worker failure scenarios.

## 9.2 Performance Optimization

- [ ] Identify slow database queries.
- [ ] Add indexes based on query patterns.
- [ ] Measure API response latency.
- [ ] Measure event delivery throughput.
- [ ] Optimize database queries.
- [ ] Configure worker concurrency.
- [ ] Test concurrent event processing.
- [ ] Measure retry overhead.

## 9.3 Analytics

- [ ] Calculate delivery success rate.
- [ ] Calculate failure rate.
- [ ] Calculate average delivery duration.
- [ ] Track retry counts.
- [ ] Add delivery analytics API.

**Milestone:** Application reliability and performance are measured using repeatable tests.

---

# Phase 10: Docker and Deployment

## 10.1 Docker

- [ ] Write backend Dockerfile.
- [ ] Write frontend Dockerfile.
- [ ] Configure Docker Compose.
- [ ] Add MongoDB service.
- [ ] Add Redis service.
- [ ] Configure environment variables.
- [ ] Run application using Docker Compose.
- [ ] Test persistent database storage.
- [ ] Test container restart scenarios.

## 10.2 AWS Deployment

- [ ] Understand AWS EC2.
- [ ] Create EC2 instance.
- [ ] Configure security groups.
- [ ] Install Docker on EC2.
- [ ] Push backend image to Amazon ECR.
- [ ] Push frontend image to Amazon ECR.
- [ ] Deploy application on EC2.
- [ ] Configure Nginx reverse proxy.
- [ ] Configure environment variables securely.
- [ ] Connect managed MongoDB.
- [ ] Configure Redis hosting.
- [ ] Configure HTTPS and domain.

## 10.3 CI/CD

- [ ] Create GitHub Actions workflow.
- [ ] Run automated tests.
- [ ] Build Docker images.
- [ ] Push images to ECR.
- [ ] Automate EC2 deployment.
- [ ] Add deployment health checks.

**Milestone:** HookLens is deployed and accessible over the internet.

---

# Phase 11: Monitoring and Documentation

- [ ] Implement structured application logging.
- [ ] Add request IDs.
- [ ] Add worker logs.
- [ ] Monitor queue health.
- [ ] Monitor delivery failures.
- [ ] Add application health checks.
- [ ] Document API endpoints.
- [ ] Create architecture diagram.
- [ ] Document database schema.
- [ ] Document retry strategy.
- [ ] Document idempotency strategy.
- [ ] Document deployment process.
- [ ] Create README.md with setup instructions.
- [ ] Record performance benchmarks.

**Milestone:** Project is documented, observable, and ready for demonstration.

---

# Final Project Completion Checklist

- [ ] Authentication works.
- [ ] Endpoint CRUD works.
- [ ] Event creation works.
- [ ] HTTP webhook delivery works.
- [ ] Failed deliveries are retried.
- [ ] Delivery attempts are logged.
- [ ] Background workers process jobs.
- [ ] Exponential backoff works.
- [ ] Idempotency is implemented.
- [ ] HMAC signatures work.
- [ ] SSRF protection is implemented.
- [ ] Manual event replay works.
- [ ] Dashboard displays delivery analytics.
- [ ] Automated tests pass.
- [ ] Docker setup works.
- [ ] AWS deployment works.
- [ ] CI/CD pipeline works.
- [ ] Documentation is complete.

---

## Development Rules

1. Complete phases sequentially.
2. Do not mark a task complete until it has been implemented and tested.
3. Understand the purpose of every dependency before installing it.
4. Keep controllers, services, routes, and models separate.
5. Test every API before moving to the next feature.
6. Commit working code regularly.
7. Update CONTEXT.md whenever architecture or technology decisions change.
8. Update TASKS.md whenever a milestone is completed.
9. Record performance metrics before claiming optimizations.
10. Prefer a working, tested MVP over an unnecessarily complicated architecture.

**End Goal:** Build HookLens into a reliable webhook delivery platform that demonstrates strong backend engineering, asynchronous processing, fault tolerance, and distributed systems knowledge.