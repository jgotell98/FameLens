import 'dotenv/config';
import express, { Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic } from "./vite";
import { db, sqlite } from "./db";

async function initializeServer() {
  const app = express();

  // Middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));

  // CORS middleware
  app.use((req: Request, res: Response, next: NextFunction) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    if (req.method === 'OPTIONS') {
      return res.sendStatus(200);
    }
    next();
  });

  // Initialize database
  try {
    // Test database connection
    sqlite.prepare('SELECT 1').get();
    console.log('📦 Database connected successfully');

    // Register API routes
    registerRoutes(app);

    // Start server
    const port = process.env.PORT || 5000;
    const server = app.listen(port, () => {
      console.log(`\n🚀 Server running on port ${port}`);
    });

    // Set up Vite in development
    if (process.env.NODE_ENV === 'development') {
      await setupVite(app, server);
    } else {
      serveStatic(app);
    }

    // Error handling middleware
    app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
      console.error(err.stack);
      const status = (err as any).status || 500;
      const message = err.message || 'Something broke!';
      res.status(status).json({ message });
    });

    return { app, server, db };
  } catch (error) {
    console.error('Database initialization failed:', error);
    process.exit(1);
  }
}

// Start the server
initializeServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});