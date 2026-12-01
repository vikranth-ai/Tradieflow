# TradieFlow Backend API

RESTful API backend for the TradieFlow Business Dashboard.

## Architecture

```
backend/
├── src/
│   ├── config/         # Environment, database, and 3rd party service configuration
│   ├── controllers/    # Request handlers for incoming API requests
│   ├── middleware/     # Express middleware (auth, error handler, validators)
│   ├── models/         # Data models and database schemas
│   ├── routes/         # API endpoint definitions and router mounting
│   ├── services/       # Core business logic
│   ├── types/          # TypeScript type definitions and interfaces
│   ├── utils/          # Helper utilities and loggers
│   └── index.ts        # Express application entrypoint
├── .env.example        # Environment variable template
├── package.json        # Dependencies and build scripts
└── tsconfig.json       # TypeScript configuration
```

## Available Scripts

- `npm run dev` - Start development server with live reload (`tsx watch`)
- `npm run build` - Compile TypeScript to `dist/`
- `npm start` - Run compiled server from `dist/index.js`
