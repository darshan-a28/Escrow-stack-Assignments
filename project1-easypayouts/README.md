# EasyPayouts Dashboard

This is a company dashboard I built to match a Figma design. It shows transaction data for different companies and their accounts.

## How it works

**Company Selection**

- Dropdown with 5 companies (Company 1, Company 2, etc.)
- Each company has 3 different accounts
- When you select a company, it loads that company's accounts

**Account Data**

- Shows available balance for the selected account
- Displays recent transactions in a table
- All data changes based on your selections

**Responsive Design**

- Works on desktop, tablet, and mobile
- Dropdowns are positioned on the right side
- Table scrolls horizontally on small screens

## Testing

Try selecting different companies and accounts to see how the data changes. I made sure no values are hardcoded - everything comes from the data structure.

## Technical details

- Vanilla JavaScript with simple functions
- CSS Grid and Flexbox for layout
- Mobile-first responsive design
- Data stored in JavaScript objects (simulating API responses)

## Files

- `index.html` - main page structure
- `script.js` - handles dropdown changes and data loading
- `styles.css` - styling and responsive breakpoints

Just open index.html in your browser to see it in action!
