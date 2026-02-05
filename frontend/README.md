# Frontend Todo Application

This is the frontend for the Todo Full-Stack Web Application built with Next.js, TypeScript, and Tailwind CSS.

## Features

- User authentication (login/signup)
- Task management (create, read, update, delete)
- Task filtering and search
- Responsive design for mobile and desktop
- Clean, modern UI with professional aesthetics

## Tech Stack

- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript 5.3+
- **Styling**: Tailwind CSS
- **Authentication**: Better Auth (simulated)
- **API Communication**: REST API via centralized API client

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
2. Navigate to the frontend directory: `cd frontend`
3. Install dependencies: `npm install`
4. Create a `.env.local` file with the following content:
   ```
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
   ```
5. Run the development server: `npm run dev`
6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (auth)/             # Authentication-related pages
│   │   │   ├── login/
│   │   │   └── signup/
│   │   ├── tasks/              # Task management pages
│   │   │   ├── page.tsx        # Tasks dashboard
│   │   │   ├── new/            # Create new task
│   │   │   └── [id]/           # Task detail/edit
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Home page (redirects to tasks if authenticated)
│   ├── components/             # Reusable UI components
│   │   ├── ui/                 # Base UI components (buttons, cards, etc.)
│   │   ├── auth-guard.tsx      # Route protection component
│   │   ├── navbar.tsx          # Navigation bar
│   │   ├── task-card.tsx       # Task display component
│   │   ├── task-list.tsx       # Task list component
│   │   ├── task-form.tsx       # Task creation/editing form
│   │   └── loader.tsx          # Loading indicators
│   ├── lib/                    # Utilities and helpers
│   │   ├── api-client.ts       # Centralized API client
│   │   └── utils.ts            # General utility functions
│   ├── hooks/                  # Custom React hooks
│   │   └── use-auth.ts         # Authentication state management
│   └── styles/                 # Global styles
│       └── globals.css         # Tailwind CSS configuration
├── public/                     # Static assets
├── package.json               # Dependencies
├── tailwind.config.js         # Tailwind CSS configuration
└── tsconfig.json              # TypeScript configuration
```

## API Integration

The frontend communicates with the backend through a centralized API client located at `src/lib/api-client.ts`. All API calls follow the contract defined in the project specifications.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request