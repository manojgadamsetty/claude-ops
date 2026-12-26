# Architecture: <System Name>

## Topology

```text
Client -> API/Edge -> <Application Service> -> <Domain/Store>
                     |                         |
                     +-> Queue/Worker --------+
                     +-> External Provider
```

## Entry points
- HTTP: `<src/routes...>`
- Worker: `<src/jobs...>`
- CLI: `<src/cli...>`
- Scheduled: `<src/schedules...>`

## Bounded contexts
| Context | Owns | Public contract | Persistence |
|---|---|---|---|
| Billing | Charges, invoices | `<package/type>` | Billing store |
| Identity | Users, sessions | `<package/type>` | Identity store |

## Request / data flow
1. Entry point validates an external request.
2. Application service authorizes and resolves a contract.
3. Domain logic applies invariants.
4. Data adapter persists and publishes integration events.
5. Response or event is returned at the original boundary.

## Key invariants
- `<Invariant that must always hold>`
- `<State transition that cannot bypass validation>`
- `<Data ownership or consistency rule>`

## Shared contracts
- `<module or package>: <public type/API>`
- Schemas are generated or versioned by `<process>`.

## Do not touch / high blast radius
- `<critical module or migration>` — <reason>
- Acceptance tests in `tests/acceptance/**` — human-approved changes only.
- Public schemas under `<path>` — require compatibility review.

## Ownership and blast radius
- Primary owner: `<team or role>`
- On-call / reviewer: `<team or role>`
- Deploy coupling: `<services that must ship together>`
- Rollback: `<safe rollback path>`
