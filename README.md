# T3 Supabase Template

A feature-rich, production-ready template for building full-stack applications using the T3 stack, with Supabase for authentication and database.

![Project Screenshot](https://example.com/screenshot.png) <!-- Replace with a real screenshot -->

## ✨ Features

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with [shadcn/ui](https://ui.shadcn.com/) components
- **API**: End-to-end typesafe APIs with [tRPC](https://trpc.io/)
- **Database**: [PostgreSQL](https://www.postgresql.org/) from Supabase
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/) for typesafe database access
- **Authentication**: [Supabase Auth](https://supabase.com/docs/guides/auth) with Magic Links (email OTP)
- **UI Components**:
  - Dark/light mode with `next-themes`
  - Forms with `react-hook-form` and `zod`
  - Toast notifications with `sonner`
- **Code Quality**:
  - Linting and formatting with [Biome](https://biomejs.dev/)
  - Git hooks with [Husky](https://typicode.github.io/husky/) and [lint-staged](https://github.com/okonet/lint-staged)
  - Conventional commits with [commitlint](https://commitlint.js.org/)
- **Database Migrations**: Schema management and migrations with [Drizzle Kit](https://orm.drizzle.team/drizzle-kit/overview)
- **Custom User Trigger**: SQL trigger to automatically sync new Supabase auth users to a public `users` table.

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (or `npm`/`yarn`/`pnpm`)
- A [Supabase](https://supabase.com/) account

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/t3-supabase-template.git
cd t3-supabase-template
```

### 2. Install Dependencies

```bash
bun install
```

### 3. Set Up Supabase

1.  Go to the [Supabase Dashboard](https://app.supabase.com/) and create a new project.
2.  Navigate to **Project Settings** > **API**.
3.  Find your **Project URL** and `anon` **public** key.
4.  Navigate to **Project Settings** > **Database**.
5.  Find your database connection string.

### 4. Configure Environment Variables

Copy the `.env.example` file to a new file named `.env`:

```bash
cp .env.example .env
```

Update the `.env` file with your Supabase project details:

```env
# Main database connection string (used by Drizzle)
DATABASE_URL="your_supabase_connection_string"

# Direct database connection string (for migrations)
DATABASE_DIRECT_URL="your_supabase_direct_connection_string"

# Supabase project URL
NEXT_PUBLIC_SUPABASE_URL="your_supabase_project_url"

# Supabase anon key
NEXT_PUBLIC_SUPABASE_ANON_KEY="your_supabase_anon_key"

# Your local development URL
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

### 5. Supabase Email Template Configuration

For Magic Link authentication to work correctly, you need to update the default email templates in Supabase.

1.  Go to your Supabase project dashboard.
2.  Navigate to **Authentication** > **Email Templates**.
3.  Update the **Confirm signup** and **Magic Link** templates to use the following URL format. This ensures users are redirected back to your application correctly after clicking the link in the email.

    ```html
    <a href="{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=signup">Confirm your email</a>
    ```
    For Magic Link, the type would be `magiclink`.
    ```html
    <a href="{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=magiclink">Log in</a>
    ```

### 6. Database Setup

First, push the Drizzle schema to your Supabase database. This will create the tables defined in your schema (`src/server/db/schema.ts`).

```bash
bun db:push
```

Next, run the database migrations. This will execute any pending SQL migration files, such as the trigger to sync new users from Supabase Auth.

```bash
bun db:migrate
```

### 7. Run the Development Server

You are now ready to start the development server.

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📜 Available Scripts

- `bun dev`: Starts the development server.
- `bun build`: Creates a production build.
- `bun start`: Starts the production server.
- `bun check`: Runs Biome to check for linting and formatting errors.
- `bun db:push`: Pushes the Drizzle schema to the database.
- `bun db:generate`: Generates Drizzle migrations based on schema changes.
- `bun db:migrate`: Applies generated migrations to the database.
- `bun db:studio`: Opens the Drizzle Studio to browse your database.

## 🤝 Contributing

Contributions are welcome! Please feel free to open an issue or submit a pull request.

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
