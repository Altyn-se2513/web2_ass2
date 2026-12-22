# Assignment 2: Personal Portfolio Management System

Name: Altyn Abdinurova
Group: SE-2513
Course: Web Technologies 2

## About
This is a backend REST API for managing personal profiles built with Node.js and Express.js. There is no frontend here, so all endpoints, validation rules, and error handlers are tested directly through HTTP requests in Postman.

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
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
The server runs on `http://localhost:3000`.

## Endpoints

| Method | Endpoint | What it does | Status codes |
| :--- | :--- | :--- | :--- |
| GET | `/api/profiles` | Get all profiles | 200 |
| GET | `/api/profiles/:id` | Get one profile by id | 200, 400, 404 |
| POST | `/api/profiles` | Create a new profile | 201, 400 |
| PUT | `/api/profiles/:id` | Update a profile (all fields required) | 200, 400, 404 |
| DELETE | `/api/profiles/:id` | Delete a profile | 204, 400, 404 |

## Description of steps
1. **Setup:** I initialized the project with `npm init -y`, installed `express`, and split the code into folders (`models`, `controllers`, `routes`, `middleware`, and `screen` for screenshots) instead of keeping everything in one file.
2. **Server entry point (`app.js`):** Configured Express to parse JSON bodies using `express.json()`, mounted the `/api/profiles` routes, added `notFound` and `errorHandler` at the end of the middleware chain, and ran the server on port 3000.
3. **Model (`models/profile.model.js`):** Created an in-memory array to store profile objects and simple functions to get, add, update, and delete them.
4. **Routes (`routes/profileRoutes.js`):** Used `express.Router()` to connect `GET`, `POST`, `PUT`, and `DELETE` paths to the controller and attach validation middleware where needed.
5. **Controller (`controllers/profile.controller.js`):** Wrote the CRUD logic and made sure each case returns the right HTTP status code (`200`, `201`, `204`, `400`, or `404`).
6. **Middleware:**
  - `validateId.js`: checks that `:id` is a valid number and returns `400` if someone passes something like `"abc"`.
  - `validateProfile.js`: checks that required fields are present and that the email format is valid on `POST` and `PUT`.
  - `errors.js`: handles broken JSON (`SyntaxError` -> `400`), unknown routes (`404`), and unexpected server errors (`500`).
7. **Testing in Postman:** Tested every normal CRUD request and every error case in Postman, saving the screenshots in `screen/`. For the `500` error test, I temporarily threw an error in the code, took the screenshot, and removed it afterward.

## Screenshots

### Setup, server startup & project structure
![Setup and structure](screen/00-setup-and-structure.png)

### Code structure

#### Model (`models/profile.model.js`)
![Model code](screen/code-model.png)

#### Routes (`routes/profileRoutes.js`)
![Routes code](screen/code-routes.png)

#### Controller (`controllers/profile.controller.js`)
![Controller code](screen/code-controller.png)

#### Middleware (`middleware/`)
![Middleware code](screen/code-middleware.png)

### Postman tests

#### Step 1: GET all profiles (200)
![Get all profiles](screen/01_get_all.png)

#### Step 2: GET profile by ID (200)
![Get profile by id](screen/02_get_by_id.png)

#### Step 3: POST create profile (201)
![Create profile](screen/03_post_create.png)

#### Step 4: PUT update profile (200)
![Update profile](screen/04_put_update.png)

#### Step 5: DELETE profile (204)
![Delete profile](screen/05_delete.png)

#### Step 6: POST with invalid email (400)
![Invalid email](screen/06_bad_email_400.png)

#### Step 7: GET with invalid ID "abc" (400)
![Invalid id](screen/07_bad_id_400.png)

#### Step 8: POST with broken JSON (400)
![Invalid JSON](screen/08_invalid_json_400.png)

#### Step 9: GET nonexistent profile ID (404)
![Profile not found](screen/09_not_found_id_404.png)

#### Step 10: GET unknown route (404)
![Unknown route](screen/10_unknown_route_404.png)

#### Step 11: Server error test (500)
![Server error](screen/11_server_error_500.png)

#### Step 12: POST missing `bio` field (400)
![Missing bio](screen/12-post-missing-bio.png)

## Reflection
At first I thought splitting the code into separate folders (`models`, `controllers`, `routes`, `middleware`) was overkill for a small project, but once I wired everything together it actually made debugging way easier. The hardest part for me was getting the middleware order right in `app.js` and catching validation edge cases — for example, my first version accepted `"hello"` as an email and returned `404` instead of `400` when the ID was `"abc"`. Testing every bad case in Postman caught those issues pretty quickly (including realizing I had left invalid JSON in the body during a `GET` request). Since data is stored in an array, it resets on every server restart, so the next logical step would be connecting a real database like PostgreSQL.