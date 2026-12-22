# Twiggy Genie — System Architecture

## 1. Overview

Twiggy Genie is an AI-powered food ordering platform designed to provide personalized, safe, and conversational food ordering experiences using the Model Context Protocol (MCP).

## 2. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js, TypeScript |
| UI | Tailwind CSS, shadcn/ui |
| Backend | Node.js, Express.js |
| Database | Supabase PostgreSQL |
| AI Model (planned) | Google Gemini |
| Agent Protocol (planned) | Model Context Protocol |
| Validation | Zod |
| Testing | Vitest, Supertest |
| Version Control | Git, GitHub |

## 3. Proposed System Architecture

```mermaid
flowchart TD
    A[Next.js Frontend] --> B[Express Backend]
    B --> C[AI Agent]
    C --> D[MCP Server]
    D --> E[Business Logic Services]
    B --> E
    E --> F[Supabase PostgreSQL]
    E --> G[Safety and Validation]
```

## 4. Database

The catalog database currently contains:

- 120 restaurants
- 3,000 dishes
- Restaurant availability and location information
- Dietary classifications
- Allergen information
- Dish prices and preparation times

## 5. Planned MCP Tools

1. search_restaurants
2. get_menu
3. add_to_cart
4. view_cart
5. preview_order
6. place_order
7. track_order
8. cancel_order

## 6. Planned Security and Safety

- Bearer token authentication
- Server-side input validation
- Row-level security
- Allergen and dietary restriction enforcement
- Budget validation
- Explicit order confirmation
- Additional confirmation for high-value orders
- Prompt injection protection
- Secure environment variable management

## 7. Current Implementation Status

- Frontend foundation initialized.
- Express backend configured.
- Supabase database connected.
- Official catalog dataset imported.
- Database access restrictions configured.
- Four automated backend tests passed.

The remaining architecture will be implemented and documented incrementally.