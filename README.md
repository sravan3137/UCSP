# Unified Campus Connect Portal

## Introduction
A role-based campus management system designed to support Admin, Faculty, and Student workflows with secure access and organized data handling.

## Features
- Role-based system for Admin, Faculty, and Student
- JWT-based authentication and protected routing
- Admin dashboards with data visualizations
- Time-limited announcements using MongoDB TTL indexing
- Server-side pagination for efficient data handling
- Clean UI built with Tailwind CSS
- Modular architecture for scalability

## Tech Stack
- MERN Stack (MongoDB, Express, React, Node.js)
- Tailwind CSS
- JWT Authentication

## Installation
Clone the repository
```powershell
git clone https://github.com/sravan3137/Uniform-Campus-Connect-Portal
cd Uniform-Campus-Connect-Portal
```
Backend Setup
```powershell
cd backend
npm install
npm run dev
```
Frontend Setup
```powershell
cd ../frontend/my-app
npm install
npm run dev
```
For this to work properly, create a .env file inside the backend folder and add the following environment variables:
```env
MONGODB_URI=<your MongoDB connection string>
JWT_SECRETKEY_1=<your own secret key>
```
MONGODB_URI is the connection string used by Mongoose to connect your backend to your MongoDB database.
You can obtain this connection string by creating a cluster in MongoDB Atlas at https://www.mongodb.com/products/platform/atlas-database and then using the “Connect” → “MongoDB Drivers”->copy connection string and paste in .env

JWT_SECRETKEY_1 should be any long, random string that you use as the secret for signing your JWTs.
*Created by [sravan3137](https://github.com/sravan3137)*
