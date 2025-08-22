Authentication App (Vite + React)

A minimal demo app with Login, Sign-Up, and a protected Blank page to mimic session management on the frontend. Includes comprehensive input validation and responsive UI.
Getting Started

    Prerequisites: Node.js (v18+ recommended)

    Install dependencies:

        npm i

    Run the app:

        npm run dev

    Open the app:

        Visit the local URL shown in the terminal (typically http://localhost:5173)

App Flow

    On start, the app opens on the Login screen.

    Click “Sign Up” to navigate to the Sign-Up screen.

    After successful Sign-Up, the app redirects back to the Login screen.

    Login to navigate to a protected Blank page (simulated session).

    Click “Logout” to clear the session and return to the Login screen.

    The Blank page is a protected route and not accessible without “login.”

Features

    Routing between Login, Sign-Up, and a protected Blank page.

    Frontend-only session simulation with protected route.

    Reusable UI components (Button, Card, FormField).

    Fully responsive screens.

    Clean, user-friendly styling.

    Comprehensive validation with inline error messages.

Validation Rules

    Name: alphabets and spaces only.

    Username: alphanumeric with allowed special characters (@ # $ % ^ & + = . _ -).

    Password: same character set as username; must not equal username.

    Confirm Password: must match Password.

    Email: valid format (e.g., Gmail-style).

    Phone: country code + number only (E.164 compatible, e.g., +1234567890).

If any field fails validation, an error message appears below the input.
Notes

    This project demonstrates the UX flow and validation with a protected route.

    The protected Blank page mimics session management and includes a Logout button to return to Login.
