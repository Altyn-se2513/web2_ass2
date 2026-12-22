# Assignment 2: Personal Portfolio Management System

Name: Altyn Abdinurova
Group: SE-2513
Course: Web 2

## About
This is a backend REST API for managing personal profiles, built with Node.js and Express.js. There is no frontend in this assignment — everything is tested through HTTP requests in Postman.

## Project structure
```text
web2_ass2/
├── app.js
├── package.json
├── routes/
│   └── profileRoutes.js
├── controllers/
│   └── profile.controller.js
├── models/
│   └── profile.model.js
├── middleware/
│   ├── validateId.js
│   ├── validateProfile.js
│   └── errors.js
└── screen/
```

## How to run
1. Install packages:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
Server runs on `http://localhost:3000`.

## Endpoints

| Method | Endpoint | What it does | Status codes |
| :--- | :--- | :--- | :--- |
| GET | `/api/profiles` | Get all profiles | 200 |
| GET | `/api/profiles/:id` | Get one profile by id | 200, 400, 404 |
| POST | `/api/profiles` | Create a new profile | 201, 400 |
| PUT | `/api/profiles/:id` | Update a profile (all fields required) | 200, 400, 404 |
| DELETE | `/api/profiles/:id` | Delete a profile | 204, 400, 404 |

## Description of steps
1. Created the project with `npm init -y` and installed Express.
2. Created `app.js`: it parses JSON with `express.json()`, connects routes and error handlers, and runs on port 3000.
3. Created the model, which stores profiles in an array.
4. Created `routes/profileRoutes.js` with `express.Router()`.
5. Created the controller with CRUD functions and status codes.
6. Added middleware: `validateId`, `validateProfile`, `notFound` and `errorHandler`.
7. Tested valid and invalid requests in Postman. For the 500 test, I temporarily added an error to the code and then removed it.

## Screenshots (Postman)

### Step 1: GET all profiles (200)
![Get all profiles](screen/01_get_all.png)

### Step 2: GET profile by ID (200)
![Get profile by id](screen/02_get_by_id.png)

### Step 3: POST create profile (201)
![Create profile](screen/03_post_create.png)

### Step 4: PUT update profile (200)
![Update profile](screen/04_put_update.png)

### Step 5: DELETE profile (204)
![Delete profile](screen/05_delete.png)

### Step 6: POST with invalid email (400)
![Invalid email](screen/06_bad_email_400.png)

### Step 7: GET with invalid ID "abc" (400)
![Invalid id](screen/07_bad_id_400.png)

### Step 8: POST with broken JSON (400)
![Invalid JSON](screen/08_invalid_json_400.png)

### Step 9: GET nonexistent profile ID (404)
![Profile not found](screen/09_not_found_id_404.png)

### Step 10: GET unknown route (404)
![Unknown route](screen/10_unknown_route_404.png)

### Step 11: Server error test (500)
![Server error](screen/11_server_error_500.png)

## Reflection
At first I thought splitting the code into folders (models, controllers, routes, middleware) was unnecessary for such a small project, but after doing it I saw that it is much easier to find and fix bugs when everything is in its own file. The hardest part for me was getting the middleware order right in app.js and figuring out validation edge cases — for example, my first version accepted "hello" as an email and returned 404 instead of 400 when the ID was "abc". Testing every bad case in Postman helped catch those things. Since data is stored in an array, everything resets when I restart the server, so the next logical step would be connecting a database like PostgreSQL.
## How to run
```bash
npm install
node app.js
```
