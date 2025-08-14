# 🍽️ SmartDine POS System - Commands Guide

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Prerequisites](#prerequisites)
3. [Initial Setup](#initial-setup)
4. [Running the Application](#running-the-application)
5. [Development Commands](#development-commands)
6. [Database Commands](#database-commands)
7. [Testing Commands](#testing-commands)
8. [Build & Deployment](#build--deployment)
9. [Troubleshooting](#troubleshooting)
10. [API Endpoints](#api-endpoints)

---

## 🎯 Project Overview

**SmartDine POS System** is a full-stack restaurant point-of-sale application with:
- **Backend**: Spring Boot 3.5.0 + MongoDB (Java 17)
- **Frontend**: React 18 + Vite + Tailwind CSS
- **Features**: Real-time orders, dashboard analytics, user authentication, menu management

**Project Structure:**
```
smart-dine-pos/
├── pos-backend/          # Spring Boot API server
├── pos-frontend/         # React client application
├── COMMANDS_GUIDE.md     # This document
└── README.md            # Project documentation
```

---

## 🔧 Prerequisites

### Required Software:
```bash
# Java 17 (OpenJDK)
java -version  # Should show version 17.x.x

# Node.js 18+ and npm
node --version  # Should show version 18+
npm --version

# MongoDB 8.0+
mongod --version

# Maven 3.9+
mvn --version
```

### Installation Commands:
```bash
# macOS with Homebrew
brew install openjdk@17 node maven mongodb-community

# Set Java 17 as default
export JAVA_HOME='/opt/homebrew/opt/openjdk@17'
echo 'export JAVA_HOME="/opt/homebrew/opt/openjdk@17"' >> ~/.zshrc
```

---

## 🚀 Initial Setup

### 1. Clone & Navigate
```bash
# Navigate to project directory
cd /path/to/smart-dine-pos
```

### 2. Backend Setup
```bash
# Navigate to backend
cd pos-backend

# Install dependencies (automatic with Maven)
mvn clean install

# Verify Java version
java -version  # Must be 17.x.x
```

### 3. Frontend Setup
```bash
# Navigate to frontend
cd ../pos-frontend

# Install dependencies
npm install

# Verify installation
npm list --depth=0
```

### 4. Database Setup
```bash
# Start MongoDB service
brew services start mongodb-community

# Verify MongoDB is running
mongo --eval "db.stats()"

# Or use MongoDB Compass GUI
open /Applications/MongoDB\ Compass.app
```

---

## ▶️ Running the Application

### Quick Start (Two Terminal Approach)

**Terminal 1 - Backend:**
```bash
cd pos-backend
export JAVA_HOME='/opt/homebrew/opt/openjdk@17'
mvn spring-boot:run
```
*Backend will start on: http://localhost:8080*

**Terminal 2 - Frontend:**
```bash
cd pos-frontend
npm run dev
```
*Frontend will start on: http://localhost:5173*

### Alternative Start Methods

**Backend with Custom Port:**
```bash
mvn spring-boot:run -Dspring-boot.run.arguments=--server.port=8081
```

**Frontend with Custom Port:**
```bash
npm run dev -- --port 3000
```

**Background Mode:**
```bash
# Backend in background
nohup mvn spring-boot:run > backend.log 2>&1 &

# Frontend in background
nohup npm run dev > frontend.log 2>&1 &
```

---

## 💻 Development Commands

### Backend Development
```bash
cd pos-backend

# Compile only
mvn compile

# Run with development profile
mvn spring-boot:run -Dspring-boot.run.profiles=dev

# Hot reload (auto-restart on changes)
mvn spring-boot:run -Dspring-boot.run.fork=false

# Clean and rebuild
mvn clean compile

# View application logs
tail -f target/spring-boot.log
```

### Frontend Development
```bash
cd pos-frontend

# Development server with hot reload
npm run dev

# Preview production build
npm run preview

# Lint code
npm run lint

# Format code (if ESLint configured)
npm run lint:fix

# Check dependencies
npm audit
```

### Code Quality
```bash
# Backend: Maven checkstyle (if configured)
mvn checkstyle:check

# Frontend: ESLint
npm run lint

# Frontend: Type checking (if TypeScript)
npm run type-check
```

---

## 🗄️ Database Commands

### MongoDB Management
```bash
# Start MongoDB
brew services start mongodb-community

# Stop MongoDB
brew services stop mongodb-community

# Restart MongoDB
brew services restart mongodb-community

# Connect to MongoDB shell
mongosh

# View databases
show dbs

# Use restaurant database
use restaurant_pos

# View collections
show collections

# View sample data
db.orders.find().limit(5).pretty()
db.customers.find().limit(5).pretty()
```

### Database Operations
```bash
# Backup database
mongodump --db restaurant_pos --out ./backup/

# Restore database
mongorestore --db restaurant_pos ./backup/restaurant_pos/

# Drop database (DANGER!)
mongosh --eval "use restaurant_pos; db.dropDatabase()"

# Import sample data
mongoimport --db restaurant_pos --collection orders --file sample_orders.json
```

---

## 🧪 Testing Commands

### Backend Testing
```bash
cd pos-backend

# Run all tests
mvn test

# Run specific test class
mvn test -Dtest=OrderControllerTest

# Run tests with coverage
mvn test jacoco:report

# Integration tests only
mvn test -Dtest=**/*IntegrationTest

# Skip tests during build
mvn compile -DskipTests
```

### Frontend Testing
```bash
cd pos-frontend

# Run unit tests (if configured)
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# End-to-end tests (if configured)
npm run test:e2e
```

### API Testing
```bash
# Test login endpoint
curl -X POST http://localhost:8080/api/user/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@restaurant.com", "password": "admin123"}'

# Test dashboard endpoint (requires auth)
curl -X GET http://localhost:8080/api/dashboard \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Test orders endpoint
curl -X GET http://localhost:8080/api/orders \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 🏗️ Build & Deployment

### Production Builds

**Backend:**
```bash
cd pos-backend

# Create production JAR
mvn clean package

# Run production JAR
java -jar target/restaurant-pos-system-1.0.0.war

# Create Docker image (if Dockerfile exists)
docker build -t smartdine-backend .
```

**Frontend:**
```bash
cd pos-frontend

# Create production build
npm run build

# Preview production build
npm run preview

# Serve with static server
npx serve -s dist -p 3000
```

### Environment Configuration

**Backend (application.properties):**
```properties
# Development
spring.profiles.active=dev
server.port=8080
spring.data.mongodb.uri=mongodb://localhost:27017/restaurant_pos

# Production
spring.profiles.active=prod
server.port=8080
spring.data.mongodb.uri=mongodb://prod-server:27017/restaurant_pos
```

**Frontend (.env files):**
```bash
# .env.development
VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_ENV=development

# .env.production
VITE_API_BASE_URL=https://api.smartdine.com/api
VITE_APP_ENV=production
```

---

## 🔧 Troubleshooting

### Common Issues & Solutions

#### Backend Issues:
```bash
# Java version error
export JAVA_HOME='/opt/homebrew/opt/openjdk@17'
java -version

# Port already in use
lsof -ti:8080 | xargs kill -9
mvn spring-boot:run

# MongoDB connection error
brew services restart mongodb-community
mongosh --eval "db.stats()"

# Maven wrapper issues
mvn clean install
chmod +x mvnw
```

#### Frontend Issues:
```bash
# Node modules issues
rm -rf node_modules package-lock.json
npm install

# Port conflicts
npm run dev -- --port 3001

# Build errors
npm run build --verbose

# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

#### Database Issues:
```bash
# Reset MongoDB
brew services stop mongodb-community
rm -rf /opt/homebrew/var/mongodb/*
brew services start mongodb-community

# Fix permissions
sudo chown -R $(whoami) /opt/homebrew/var/mongodb
```

### Log Locations:
```bash
# Backend logs
tail -f pos-backend/target/spring-boot.log

# MongoDB logs
tail -f /opt/homebrew/var/log/mongodb/mongo.log

# System logs
tail -f /var/log/system.log | grep -i mongodb
```

---

## 🌐 API Endpoints

### Authentication
```bash
POST /api/user/login          # User login
POST /api/user/register       # User registration
GET  /api/user/profile        # Get user profile
```

### Dashboard
```bash
GET  /api/dashboard           # Dashboard metrics
GET  /api/dashboard/metrics   # Real-time metrics
```

### Orders
```bash
GET    /api/orders            # Get all orders
POST   /api/orders            # Create new order
GET    /api/orders/{id}       # Get specific order
PUT    /api/orders/{id}       # Update order
DELETE /api/orders/{id}       # Delete order
```

### Menu & Items
```bash
GET    /api/menu              # Get menu items
POST   /api/menu              # Add menu item
PUT    /api/menu/{id}         # Update menu item
DELETE /api/menu/{id}         # Delete menu item
```

### Customers
```bash
GET    /api/customers         # Get all customers
POST   /api/customers         # Create customer
GET    /api/customers/{id}    # Get specific customer
PUT    /api/customers/{id}    # Update customer
```

### Tables
```bash
GET    /api/tables            # Get all tables
POST   /api/tables            # Create table
PUT    /api/tables/{id}       # Update table status
```

---

## 📊 Monitoring & Performance

### Application Health
```bash
# Backend health check
curl http://localhost:8080/actuator/health

# Frontend availability
curl http://localhost:5173/

# Database connection
mongosh --eval "db.adminCommand('ping')"
```

### Performance Monitoring
```bash
# Monitor backend processes
ps aux | grep java

# Monitor frontend processes
ps aux | grep node

# Monitor MongoDB
mongostat

# Monitor system resources
top -p $(pgrep -f "spring-boot")
```

---

## 🎯 Quick Reference

### Most Used Commands:
```bash
# Start everything
cd pos-backend && export JAVA_HOME='/opt/homebrew/opt/openjdk@17' && mvn spring-boot:run &
cd pos-frontend && npm run dev &

# Stop everything
pkill -f "spring-boot"
pkill -f "vite"

# Reset everything
brew services restart mongodb-community
cd pos-backend && mvn clean install
cd pos-frontend && rm -rf node_modules && npm install
```

### Access URLs:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8080/api
- **MongoDB**: mongodb://localhost:27017

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review application logs
3. Verify all prerequisites are installed
4. Check GitHub issues or documentation

**Happy Coding! 🚀**
