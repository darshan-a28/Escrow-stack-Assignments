# Stock Broker Dashboard

This is a web app where users can login and track stock prices in real-time. I built it as part of an assessment.

## What it does

**Login System**

- Just enter any email and password to login
- I added two demo accounts: john@example.com and jane@example.com (password: demo123)

**Stock Tracking**

- You can subscribe to 5 different stocks: Google, Tesla, Amazon, Meta, and NVIDIA
- Prices update every second with random changes (between -2% to +2%)
- Each user gets their own portfolio that saves in the browser

**Multi-user Support**

- Multiple people can use it at the same time in different browser tabs
- Everyone sees their own stocks and the prices update for everyone simultaneously

## Testing it out

Want to see the multi-user thing in action? Open two browser tabs:

- Tab 1: Login as john@example.com
- Tab 2: Login as jane@example.com
- Subscribe to different stocks in each tab
- Watch how both update at the same time

## Stock Info

- Google (GOOG): starts around $2,800
- Tesla (TSLA): starts around $250
- Amazon (AMZN): starts around $3,400
- Meta (META): starts around $480
- NVIDIA (NVDA): starts around $900

Prices move randomly but I made sure they don't go too crazy (max ±30% from starting price).

## Technical stuff

- Pure JavaScript, no libraries
- Uses localStorage to remember user subscriptions
- Responsive design that works on mobile
- Price updates happen with setInterval every 1000ms

## Files

- `index.html` - main page with login and dashboard
- `script.js` - all the JavaScript logic
- `styles.css` - styling and responsive design

Just open index.html in your browser and you're good to go!
