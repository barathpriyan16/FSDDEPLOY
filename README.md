# StudyCloud

Cloud-Based Collaborative Study Notes Sharing Platform is a full-stack academic SaaS-style application for uploading, exploring, saving, downloading, and recommending study notes.

## Stack

- Frontend: React, Vite, Tailwind CSS, Framer Motion, React Router, Axios, Lucide icons
- Backend: Spring Boot, Spring Web, Spring Security, Spring Data JPA, JWT, BCrypt, MySQL
- ML service: Flask, scikit-learn, TF-IDF vectorizer, cosine similarity
- Database: MySQL with `users`, `notes`, `favorites`, and PDF binary storage

## Project Structure

```text
frontend/        React application
backend/         Spring Boot REST API
ml-service/      Flask recommendation API
backend/database/schema.sql
docker-compose.yml
```

## Setup

1. Start MySQL:

```bash
docker compose up -d
```

2. Configure environment files:

```bash
cp frontend/.env.example frontend/.env
cp ml-service/.env.example ml-service/.env
```

Update `backend/src/main/resources/application.properties` if your MySQL username, password, or port is different.

3. Install Maven, then run the Spring Boot backend:

```bash
cd backend
mvn spring-boot:run
```

The Spring Boot backend runs on `http://127.0.0.1:5000`, matching the frontend's existing `VITE_API_URL`.

4. Install and run the ML service:

```bash
cd ml-service
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

5. Install and run the frontend:

```bash
cd frontend
npm install
npm run dev
```

Open `http://127.0.0.1:5173`.

## API Overview

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/notes?q=&subject=`
- `POST /api/notes`
- `GET /api/notes/:id`
- `GET /api/notes/:id/file`
- `DELETE /api/notes/:id`
- `GET /api/favorites`
- `POST /api/favorites/:noteId`
- `GET /api/dashboard`
- `GET /api/profile`

## Recommendation Flow

Uploaded PDFs are stored directly in MySQL in `notes.file_data` as a `LONGBLOB`. The frontend reads PDFs through `GET /api/notes/:id/file`, so SQL is the main storage for both metadata and files.

The Spring Boot API calls the Flask service at `app.ml-service-url` with the selected note and candidate notes. Flask combines `title`, `subject`, `description`, and `tags`, vectorizes the corpus with TF-IDF, computes cosine similarity, and returns the highest-scoring related notes.

If the ML service is unavailable, the backend falls back to subject-based recommendations so the product remains usable during local development.

## Production Notes

- Serve the Vite build behind a CDN or static host.
- Run Spring Boot and Flask behind a reverse proxy.
- Use managed MySQL in production and require SSL at the provider/network layer.
- Store production secrets only in environment variables or a secret manager.
- Add rate limiting and request logging before public deployment.
