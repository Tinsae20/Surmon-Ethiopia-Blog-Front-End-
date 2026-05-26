# Surmon Ethiopia Blog Frontend

Next.js frontend for the NestJS blog REST API in the parent project.

## Setup

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

The frontend runs on `http://localhost:3001` and expects the API at `NEXT_PUBLIC_API_URL` (`http://localhost:3000` by default).

## API Usage

- `GET /posts`
- `GET /posts/featured`
- `GET /posts/:slug`
- `GET /categories`
- `GET /categories/:category/posts`
- `GET /tag`
- `GET /tag/:slug`

