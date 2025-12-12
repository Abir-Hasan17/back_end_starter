# Advanced Authentication Backend

This repository contains a robust and secure backend starter project for Node.js applications, focusing on a comprehensive authentication system. It includes local (email/password) authentication, social logins (Google, GitHub, Facebook), and a secure email verification process.

## ✨ Features

-   **Local Authentication**: Secure user registration and login using email and password.
-   **Social Authentication**: Seamless login and registration with:
    -   Google (OAuth 2.0)
    -   GitHub (OAuth 2.0)
    -   Facebook (OAuth 2.0)
-   **Email Verification**: New users who register locally must verify their email address.
    -   A unique verification link is sent to the user's email.
    -   The link is valid for 48 hours.
    -   Unverified user data is automatically cleaned up from the database after the token expires.
-   **JWT-based Authentication**: Secure session management using JSON Web Tokens (Access and Refresh Tokens).
-   **Password Hashing**: Passwords are securely hashed using `bcryptjs` before being stored.
-   **Cookie-based Token Storage**: JWTs are stored in secure, HTTP-only cookies.
-   **Structured Project Layout**: Organized and scalable folder structure.
-   **Centralized Error Handling**: Middleware for handling application errors.
-   **Environment Variable Management**: Uses a `.env` file for easy configuration.

## 🛠️ Technologies Used

-   **Backend**: Node.js, Express.js
-   **Database**: MongoDB with Mongoose ODM
-   **Authentication**: Passport.js for local and social strategies, JWT for session management.
-   **Emailing**: Nodemailer with Gmail for sending verification emails.
-   **Security**: `bcryptjs` for password hashing, `crypto` for token generation.
-   **Validation**: `validator.js` for data validation.

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

-   Node.js (v14 or higher)
-   MongoDB (local instance or a cloud service like MongoDB Atlas)
-   A Gmail account with an App Password enabled for sending emails.

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd back_end_starter
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create the environment file:**
    Create a `.env` file in the root of the project and add the necessary environment variables. You can use the `.env.example` as a template.

    ```
    # Server Configuration
    NODE_ENV=development
    PORT=5000
    BASE_URL=http://localhost:5000

    # MongoDB Connection
    MONGO_URI=your_mongodb_connection_string

    # JWT Secrets
    JWT_ACCESS_SECRET=your_jwt_access_secret
    JWT_REFRESH_SECRET=your_jwt_refresh_secret

    # Google OAuth Credentials
    GOOGLE_CLIENT_ID=your_google_client_id
    GOOGLE_CLIENT_SECRET=your_google_client_secret

    # GitHub OAuth Credentials
    GITHUB_CLIENT_ID=your_github_client_id
    GITHUB_CLIENT_SECRET=your_github_client_secret

    # Facebook OAuth Credentials
    FACEBOOK_CLIENT_ID=your_facebook_client_id
    FACEBOOK_CLIENT_SECRET=your_facebook_client_secret

    # Nodemailer (Gmail) Credentials
    EMAIL_USER=your_gmail_address@gmail.com
    EMAIL_PASS=your_16_digit_google_app_password
    ```

4.  **Start the server:**
    ```bash
    npm start
    ```
    The server will be running at `http://localhost:5000`.

## 🔑 Environment Variables Guide

-   `MONGO_URI`: Your MongoDB connection string.
-   `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET`: Long, random strings for signing JWTs.
-   `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`: Credentials from your Google Cloud Console project.
-   `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET`: Credentials from your GitHub OAuth App settings.
-   `FACEBOOK_CLIENT_ID` / `FACEBOOK_CLIENT_SECRET`: Credentials from your Meta for Developers App.
-   `EMAIL_USER` / `EMAIL_PASS`: Your Gmail address and a [Google App Password](https://support.google.com/accounts/answer/185833).

## 🗺️ API Endpoints

All routes are prefixed with `/api`.

| Method | Endpoint                  | Description                                      |
| :----- | :------------------------ | :----------------------------------------------- |
| `POST` | `/auth/register`          | Register a new user locally.                     |
| `POST` | `/auth/login`             | Log in a user locally.                           |
| `GET`  | `/auth/verify/:token`     | Verify a user's email with the provided token.   |
| `GET`  | `/auth/logout`            | Log out the current user.                        |
| `POST` | `/auth/refresh-token`     | Refresh the JWT access token.                    |
| `GET`  | `/auth/me`                | Get the currently authenticated user's profile.  |
| `GET`  | `/auth/google`            | Initiate Google OAuth login.                     |
| `GET`  | `/auth/google/callback`   | Callback URL for Google OAuth.                   |
| `GET`  | `/auth/github`            | Initiate GitHub OAuth login.                     |
| `GET`  | `/auth/github/callback`   | Callback URL for GitHub OAuth.                   |
| `GET`  | `/auth/facebook`          | Initiate Facebook OAuth login.                   |
| `GET`  | `/auth/facebook/callback` | Callback URL for Facebook OAuth.                 |
