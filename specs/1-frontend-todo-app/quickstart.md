# Quickstart Guide: Frontend Todo Application

## Overview
This guide provides step-by-step instructions to get the frontend Todo application up and running locally. It covers installation, configuration, and initial setup.

## Prerequisites
Before starting, ensure you have the following installed on your system:

- **Node.js**: Version 18.0 or higher
- **npm**: Version 8.0 or higher (or yarn/pnpm)
- **Git**: For version control
- **A running backend service** with the Todo API endpoints

## Installation Steps

### 1. Clone the Repository
```bash
git clone <repository-url>
cd frontend
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Environment Configuration
Create a `.env.local` file in the root of the frontend directory with the following variables:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:8000
NEXT_PUBLIC_JWT_SECRET=your-jwt-secret-key
```

**Note**: Ensure the API base URL points to your running backend service.

### 4. Run the Development Server
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

### 5. Access the Application
Open your browser and navigate to:
```
http://localhost:3000
```

## Initial Configuration

### Backend Connection
Ensure your backend service is running and accessible at the configured API base URL. The frontend expects the following endpoints:

- `GET /api/tasks` - Retrieve user's tasks
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/{id}` - Retrieve a specific task
- `PUT /api/tasks/{id}` - Update a specific task
- `PATCH /api/tasks/{id}/complete` - Toggle task completion
- `DELETE /api/tasks/{id}` - Delete a specific task

### Authentication Setup
The application uses Better Auth for authentication. Ensure your backend is configured with the same authentication mechanism and JWT secret.

## Running Tests

### Unit and Component Tests
```bash
npm run test
# or
yarn test
# or
pnpm test
```

### End-to-End Tests
```bash
npm run test:e2e
# or
yarn test:e2e
# or
pnpm test:e2e
```

## Building for Production

### Build the Application
```bash
npm run build
# or
yarn build
# or
pnpm build
```

### Run the Production Build
```bash
npm run start
# or
yarn start
# or
pnpm start
```

## Common Issues and Solutions

### Issue: Cannot connect to backend API
**Solution**: Verify that your backend service is running and accessible at the configured NEXT_PUBLIC_API_BASE_URL. Check firewall settings if applicable.

### Issue: Authentication not working
**Solution**: Ensure the JWT secret is identical between frontend and backend. Verify that the authentication endpoints are properly configured.

### Issue: Styling not applied correctly
**Solution**: Verify Tailwind CSS is properly configured. Check that the globals.css file is imported in your root layout.

## Next Steps

1. **Customize the UI**: Modify the components in the `src/components` directory to match your design requirements
2. **Add new features**: Extend the application by creating new pages in the `src/app` directory
3. **Configure deployment**: Set up your preferred deployment platform (Vercel recommended for Next.js)
4. **Set up CI/CD**: Configure automated testing and deployment pipelines
5. **Performance optimization**: Fine-tune the application based on your specific performance requirements

## Support Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Better Auth Documentation](https://better-auth.com/docs)
- [Project Repository](link-to-repo)
- [Issue Tracker](link-to-issues)