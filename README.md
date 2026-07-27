# Job Tracker Backend — Week 1

Auth + CRUD API for tracking job applications. Built to be understood,
not just run — read the comments in each file before moving on.

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Create a free Postgres database at [neon.tech](https://neon.tech) or
   [supabase.com](https://supabase.com), and copy its connection string.

3. Copy `.env.example` to `.env` and fill in `DATABASE_URL` and `JWT_SECRET`.

4. Run the schema against your database. Easiest way: paste the contents
   of `src/db/schema.sql` into your DB provider's SQL editor (Neon and
   Supabase both have one built in), and run it.

5. Start the server:
   ```
   npm run dev
   ```
   You should see `Server running on port 5000`.

## Testing the API (use Postman or curl)

**Signup**
```
POST http://localhost:5000/api/auth/signup
Body (JSON): { "email": "you@example.com", "password": "test1234" }
```
Copy the `token` from the response — you'll need it for every request below.

**Login**
```
POST http://localhost:5000/api/auth/login
Body (JSON): { "email": "you@example.com", "password": "test1234" }
```

**Create an application** (needs `Authorization: Bearer <token>` header)
```
POST http://localhost:5000/api/applications
Body (JSON):
{
  "company_name": "Google",
  "role_title": "SDE Intern",
  "status": "applied",
  "date_applied": "2026-07-20",
  "job_link": "https://careers.google.com/...",
  "notes": "Referred by senior"
}
```

**Get all applications**
```
GET http://localhost:5000/api/applications
```

**Update an application**
```
PUT http://localhost:5000/api/applications/1
Body (JSON): { "status": "interview" }
```

**Delete an application**
```
DELETE http://localhost:5000/api/applications/1
```

**Get stats**
```
GET http://localhost:5000/api/applications/stats
```

## Before you move to Week 2 (frontend), make sure you can explain out loud:

- Why passwords are hashed, not encrypted, and what bcrypt's "salt rounds" do
- What's inside a JWT, and why the server can trust it without a DB lookup
- Why every applications query filters by `user_id` — what breaks if you forget it
- Why `ON DELETE CASCADE` is on the `applications` table
- The difference between a 401 and a 404, and where each is used here

If you can't answer one of these yet, that's the thing to study next —
not new code.
