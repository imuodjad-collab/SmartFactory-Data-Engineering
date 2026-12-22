# Smart Factory architecture

## V0.1.0 runtime

```mermaid
flowchart LR
  Page[React status page] --> Health[Health service]
  Health --> Client[Fetch client]
  Client -->|GET /api/v1/health| API[FastAPI and CORS]
  Settings[Pydantic Settings] --> API
  API --> Router[v1 router]
  Router --> Endpoint[Health endpoint]
  Endpoint -->|Pydantic JSON| Health
```

The browser owns navigation, feedback and accessible retries. Fetch handles HTTP failures and a five-second timeout. The service verifies untrusted JSON before React displays it. Last success is local to the mounted page. API health confirms a valid response from this process only.

One modular Python application keeps development lightweight. The root route describes the running app. The versioned router groups endpoint modules. Schemas define the contract used by OpenAPI. Future services own processing and repositories isolate persistence. UI components must never access datasets directly.

## Planned data flow

```mermaid
flowchart LR
  Sources --> Bronze[Bronze originals]
  Bronze --> QC[Profile and validate]
  QC -->|Rejected| Q[Quarantine with reason]
  QC -->|Approved| Silver[Silver validated versions]
  Silver --> SQL[Transform and model]
  SQL --> Gold[Gold business datasets]
  Gold --> BI[Analytics Center]
  Gold --> ML[AI Laboratory]
```

1. **Collection & Cleaning** uses Data Reception and Quality Control to preserve raw files, profile records and approve clean versions.
2. **Storage & Modeling** uses Data Processing and Data Warehouse to transform validated inputs and publish trusted tables.
3. **Visualization & AI** consumes published versions for dashboards, statistics and reproducible experiments.

Each layer will have separate tools, storage namespace and execution history. Bronze, Silver and Gold describe maturity of data across those boundaries. Plan for Parquet datasets and PostgreSQL metadata. Pass dataset identifiers, versions and schema contracts through backend services. Record parameters and upstream versions to reproduce outputs. Publish only after validation, retain previous versions for rollback and resume dependent steps from checkpoints. Manual, automatic and default hybrid workflows will control approvals. Storage folders currently contain no implementation.
