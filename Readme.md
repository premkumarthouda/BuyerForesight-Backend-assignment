# 🚀 BuyerForeSight - User Management API

A lightweight, high-performance REST API for managing users, built using **Node.js** and **Express**. Designed with clean architecture principles and extensibility in mind.

---

## ⚡ Overview

This service provides a complete user management system with:

- Search & filtering  
- Dynamic sorting  
- Full CRUD operations  
- Clean and minimal API design  

Built as part of a backend engineering assessment.
#Requirements
## 1. Endpoints
- **GET /users**
    
    List users with optional filters:
    
    - `?search=`
    - `?sort=name&order=asc`
- **GET /users/:id**
    
    Get user details
    
- **POST /users**
    
    Create a new user
    
- **PUT /users/:id**
    
    Update an existing user
    
- **DELETE /users/:id**
    
    Delete a user
  ---
## 2.Data
 

- Use one of the following:
    - In-memory storage
    - SQLite
    - JSON file
---

## 🛠 Tech Stack

- Node.js  
- Express.js  
- In-memory data store (can be easily swapped with DB)  

---

## 📦 Installation

```bash
git clone <your-repo-url>
cd buyerforesight-api
npm install
