# Campus Events API – JWT Authentication

## Overview
JWT authentication implemented using NestJS, Passport and Argon2.

## Features
- User registration and login
- Argon2 password hashing
- 15-minute access tokens and 7-day refresh tokens
- JWT-protected routes using `APP_GUARD`
- Public routes using `@Public()`
- Refresh-token rotation and logout
- Swagger Bearer authentication

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/refresh` | Refresh tokens |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Current user |

## Configuration
Set `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` in `.env`.

**Note:** User data is currently stored in memory and resets when the server restarts.

## Technologies
NestJS, TypeScript, Passport JWT, Argon2, class-validator and Swagger.