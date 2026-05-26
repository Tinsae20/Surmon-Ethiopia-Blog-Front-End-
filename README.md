# Surmon Ethiopia Blog Frontend

![Surmon Ethiopia Blog Preview](./screenshot.svg)

A modern Next.js frontend for the NestJS blog REST API. This app displays featured posts, categories, tags, and the latest blog feed with Tailwind CSS styling.

## Tech Stack

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn.ui-000000?style=for-the-badge&logo=shadcn&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)

### Core libraries

- `next` — framework and App Router
- `react`, `react-dom` — UI rendering
- `typescript` — type-safe development
- `tailwindcss`, `postcss`, `autoprefixer` — utility-first styling
- `shadcn/ui` — design system and accessible UI components
- `eslint` with `eslint-config-next` — linting rules
- `lucide-react` — icon system
- `clsx`, `tailwind-merge`, `class-variance-authority` — polished utility class handling
- `@radix-ui/react-slot` — advanced component composition

## Features

- Homepage with featured article, latest posts, category navigation, and tag clouds
- API-driven content fetched from the NestJS backend
- Responsive Tailwind CSS layout with custom cards and buttons
- Search UI prepared for backend integration
- Clean frontend architecture using Next.js App Router and typed hooks

## Setup

```bash
npm install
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

## Notes

- The home page preview above is included as a local project asset.
- If the backend API is not available, the UI will still render but may display empty state placeholders.

