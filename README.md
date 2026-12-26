# Zerodha Clone

A practice trading platform inspired by Zerodha, built as a student project. It uses no real money and is not affiliated with Zerodha.

## Live links

- Website: https://zerodha-clone-mlz4.vercel.app
- Dashboard: https://zerodha-clone-rust-phi.vercel.app

The backend runs on a free server, so the first request may take about a minute.

## Features

- Signup and login with hashed passwords
- Dashboard available only after login
- Separate orders, holdings and funds for each user
- Buy and sell with checks for available funds and owned quantity
- Holdings, profit and loss, and margin calculated from the user's orders
- ₹1,00,000 of practice money per account
- Works on phone and laptop

## Tech stack

- Frontend and dashboard: React
- Backend: Node.js, Express
- Database: MongoDB Atlas
- Hosting: Vercel and Render

## Run locally

1. In `backend`, create a `.env` file with `MONGO_URL` and `TOKEN_SECRET`.
2. Start the backend:

        cd backend
        npm install
        node index.js

3. In a new terminal, start the website (`frontend`) or the dashboard (`dashboard`):

        cd dashboard
        npm install
        npm start

The React apps call the deployed backend. To use a local backend, change the backend URL in the source files.

## Limitations

- Stock prices and the NIFTY and SENSEX values are sample data.
- Orders fill at the sample price. Positions show the current day's trades.
- Some links on the website are placeholders.
