# Secure Online Election & Voting System

Beginner-friendly final-year project using **Spring Boot + React** with strong security basics.

## Stack
- Backend: Java 17, Spring Boot 3, Spring Security JWT, JPA, PostgreSQL, Flyway, MapStruct, Lombok, AOP, RSA encryption
- Frontend: React 18 + TypeScript, Vite, TailwindCSS, React Router, Axios, React Query, Framer Motion, Recharts, Lucide, React Hot Toast

## Modules
- `backend` - REST APIs, auth, role-based access, vote encryption, audit logs
- `frontend` - modern civic-tech UI with voter/admin/auditor dashboards

## Setup
1. Copy `.env.example` to `.env` and fill values.
2. Start database:
   - `docker compose up -d`
3. Run backend:
   - `cd backend`
   - `mvn spring-boot:run`
4. Run frontend:
   - `cd frontend`
   - `npm install`
   - `npm run dev`

## Roles
- `VOTER`: register/login, cast one vote per election
- `ADMIN`: manage elections/candidates, view audit logs
- `AUDITOR`: read-only audit logs + CSV export

## Security Highlights
- JWT authentication + token revocation table
- BCrypt password hashing
- RSA vote payload encryption before storage
- One vote per voter per election (DB unique constraint + service checks)
- Role-based endpoint protection
- CORS + validation + global exception handling
- AOP-driven audit logs (`LOGIN`, `LOGOUT`, `VOTE_CAST`, `ELECTION_CREATED`, `ELECTION_UPDATED`)

## API Quick View
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET/POST/PUT /api/elections`
- `POST /api/candidates`
- `GET /api/candidates/election/{electionId}`
- `POST /api/votes`
- `GET /api/votes/results/{electionId}`
- `GET /api/audit`
- `GET /api/audit/export`

## Tests
Backend includes:
- Unit test: `VoteServiceTest`
- Unit test: `EncryptionServiceTest`
- Integration test: `VoteFlowIntegrationTest`

Run with:
- `cd backend`
- `mvn test`
