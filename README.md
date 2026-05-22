# OpenJob RESTful API Versi 2

Proyek ini merupakan submission pertama untuk kelas "Belajar Fundamental Backend dengan JavaScript" (Dicoding) yang dibuat sebagai bagian dari program Coding Camp Powered by DBS Foundation. Implementasi ini juga berfungsi sebagai proyek latihan untuk materi backend; dokumentasi ini menyediakan panduan penggunaan dan dasar untuk pengembangan lebih lanjut.

Ringkasan: OpenJob adalah RESTful API untuk manajemen lowongan pekerjaan. Implementasi ini dibuat sebagai proyek latihan backend menggunakan Node.js, Express, PostgreSQL, Redis, dan RabbitMQ. Proyek berada di folder `job-api` dan dilengkapi worker/message-queue pada folder `message-queue`.

**Fitur utama**

- CRUD untuk resources: users, companies, categories, jobs, applications, bookmarks, documents
- Autentikasi berbasis JWT (access & refresh tokens)
- Upload dokumen (multer) dan penyajian statis pada `/uploads`
- Caching dengan Redis dan queue processing menggunakan RabbitMQ
- Skrip migrasi database (`node-pg-migrate`)

## Prasyarat

- Node.js 14+ dan npm
- PostgreSQL
- Redis (opsional untuk cache)
- RabbitMQ (opsional untuk queue/worker)

## Struktur penting

- `job-api/` — aplikasi utama
  - `src/app.js`, `src/server.js` — konfigurasi express & entrypoint
  - `src/routes/` — definisi routing
  - `src/controllers/`, `src/services/`, `src/repositories/` — lapisan aplikasi
  - `src/uploads/` — tempat file yang diupload
  - `migrations/` — file migrasi database
- `message-queue/` — konsumer/worker untuk pemrosesan background

## Instalasi & Menjalankan

1.  Masuk ke folder `job-api`:

        ```bash
        cd job-api
        ```

2.  Install dependensi:

        ```bash
        npm install
        ```

3.  Buat file environment dari contoh dan sesuaikan nilai:

        ```bash
        cp .env.example .env
        # edit .env sesuai konfigurasi lokal
        ```

4.  Jalankan migrasi (konfigurasi `node-pg-migrate` diperlukan):

        ```bash
        npm run migrate
        ```

5.  Jalankan aplikasi:

        - Production:
        	```bash
        	npm start
        	```
        - Development (dengan nodemon):
        	```bash
        	npm run start:dev
        	```

6.  Menjalankan worker aplikasi (queue consumer):

        ```bash
        npm run worker:applications
        ```

## Environment variables (ringkasan dari `.env.example`)

- `HOST`, `PORT`, `APP_URL`
- `PGUSER`, `PGPASSWORD`, `PGDATABASE`, `PGHOST`, `PGPORT` (Postgres)
- `ACCESS_TOKEN_KEY`, `REFRESH_TOKEN_KEY` (JWT)
- `REDIS_HOST`
- `RABBITMQ_HOST`, `RABBITMQ_PORT`, `RABBITMQ_USER`, `RABBITMQ_PASSWORD`
- `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASSWORD`

## Skrip NPM penting

- `npm start` — jalankan `node ./src/server.js`
- `npm run start:dev` — jalankan `nodemon ./src/server.js`
- `npm run worker:applications` — jalankan worker konsumer
- `npm run migrate` — jalankan migrasi database

## Migrations

Folder `migrations/` berisi file migrasi untuk membuat tabel: users, authentications, companies, categories, jobs, applications, bookmarks, user_documents, dll.

## Ringkasan Endpoint

Semua route terdaftar di `src/routes/route.js`. Berikut ringkasan endpoint per resource (path, method, auth requirement):

- Users
  - `POST /users` — buat user (public)
  - `GET /users/:userId` — detail user (public)

- Authentications
  - `POST /authentications` — login (mengembalikan access & refresh token)
  - `PUT /authentications` — refresh token
  - `DELETE /authentications` — logout (invalidate refresh token)

- Companies
  - `POST /companies` — buat company (auth required)
  - `GET /companies` — list companies
  - `GET /companies/:id` — detail company
  - `PUT /companies/:id` — update company (auth required)
  - `DELETE /companies/:id` — hapus company (auth required)

- Categories
  - `POST /categories` — buat category (auth required)
  - `GET /categories` — list categories
  - `GET /categories/:id` — detail category
  - `PUT /categories/:id` — update category (auth required)
  - `DELETE /categories/:id` — hapus category (auth required)

- Jobs
  - `POST /jobs` — buat job (auth required)
  - `GET /jobs` — list jobs (public)
  - `GET /jobs/:id` — detail job
  - `GET /jobs/company/:companyId` — jobs by company
  - `GET /jobs/category/:categoryId` — jobs by category
  - `PUT /jobs/:id` — update job (auth required)
  - `DELETE /jobs/:id` — delete job (auth required)

- Applications
  - `POST /applications` — apply for job (auth required)
  - `GET /applications` — list applications (auth required)
  - `GET /applications/:id` — application detail (auth required)
  - `GET /applications/user/:userId` — applications by user (auth required)
  - `GET /applications/job/:jobId` — applications by job (auth required)
  - `PUT /applications/:id` — update application status (auth required)
  - `DELETE /applications/:id` — delete application (auth required)

- Bookmarks
  - `POST /jobs/:jobId/bookmark` — add bookmark (auth required)
  - `GET /bookmarks` — user bookmarks (auth required)
  - `GET /jobs/:jobId/bookmark/:id` — single bookmark (auth required)
  - `DELETE /jobs/:jobId/bookmark` — delete bookmark (auth required)

- Profile
  - `GET /profile` — current user profile (auth required)
  - `GET /profile/applications` — current user applications (auth required)
  - `GET /profile/bookmarks` — current user bookmarks (auth required)

- Documents
  - `POST /documents` — upload document (auth required)
  - `GET /documents` — list documents
  - `GET /documents/:id` — get document metadata
  - `DELETE /documents/:id` — delete document (auth required)

Untuk detail parameter request/response dan validasi lihat file `src/validations/` dan `src/controllers/`.

## Queue / Worker

Folder `message-queue/` berisi layanan dan konsumer untuk pemrosesan asynchronous; jalankan worker dengan `npm run worker:applications` dari `job-api` untuk memulai consumer aplikasi (pastikan RabbitMQ terkonfigurasi di `.env`).

## Testing & Validasi

- Linter: `npm run lint`
- Tidak ada test unit otomatis yang disertakan — gunakan Postman/curl untuk manual testing.

---
