# Hotel Payment Tracker – Lab 4

## Overview

Hotel Payment Tracker is a Hotel Staff Management Web Application developed as part of the Web Application Development Lab. The application allows hotel staff to manage customer payments through complete CRUD operations using JavaScript Objects and HTML5 Local Storage. It also provides dynamic Reports and Analytics that automatically update whenever payment data changes.

---

## Features

- Home Dashboard
- Customer Registration
- Payment Management
- Revenue Reports
- Analytics Dashboard
- About Page
- Responsive Navigation Bar
- Local Storage Integration
- Dynamic Reports
- Dynamic Analytics
- Search and Filter
- Responsive Design

---

# Payment Management Module

The Payment Management page implements complete Object CRUD functionality.

## CRUD Operations

### Create
- Add new payment records
- Validate user inputs
- Store payment data in Local Storage

### Read
- Display all payment records
- Dynamic payment table
- Auto-refresh after every operation

### Update
- Edit existing payment details
- Update Local Storage automatically

### Delete
- Delete payment records
- Confirmation dialog before deletion

---

## Search Functionality

- Search payments by Customer Name
- Instant search while typing

---

## Filter Functionality

- View All Payments
- View Paid Payments
- View Pending Payments

---

# Reports Module

The Reports page automatically reads payment data from Local Storage and generates:

- Total Revenue
- Total Paid Payments
- Total Pending Payments
- Total Customers
- Monthly Revenue Report
- Recent Payment Records

All report values are generated dynamically.

---

# Analytics Module

The Analytics Dashboard displays real-time information including:

- Total Revenue
- Total Transactions
- Paid Payments
- Pending Payments
- Monthly Revenue Chart
- Recent Payment Activity

All analytics are automatically updated after every CRUD operation.

---

# Customer Registration Module

The Registration page allows hotel staff to register customers.

### Form Controls Used

- Textbox
- Email
- Mobile Number
- Date Picker
- Radio Buttons
- Dropdown
- File Upload
- Textarea
- Button

### Functionalities

- Customer Registration
- Form Validation
- Auto-generated Customer ID
- Auto-generated Temporary PIN
- Local Storage
- Display Registered Customers

---

# HTML5 APIs Used

- Local Storage API

---

# Technologies Used

- HTML5
- CSS3
- Tailwind CSS
- JavaScript (ES6)
- Font Awesome
- Google Fonts

---

# Project Structure

```text
Hotel-Payment-Tracker-Lab4/

├── css/
│   └── style.css
│
├── image/
│   └── hotel.jpg
│
├── js/
│   ├── helper.js
│   ├── payments.js
│   └── registration.js
│
├── index.html
├── registration.html
├── payments.html
├── reports.html
├── analytics.html
├── about.html
└── README.md
```

---

# Learning Outcomes

Through this project, the following concepts were implemented:

- Object CRUD Operations
- JavaScript Objects
- Arrays of Objects
- HTML5 Local Storage
- DOM Manipulation
- Event Handling
- Dynamic Data Rendering
- Search and Filter
- Responsive Web Design

---

# Future Enhancements

- REST API Integration (Express.js)
- MongoDB Database Integration
- User Authentication
- Export Reports to PDF
- Payment Receipt Generation
- Dashboard Charts using Chart.js

---

# Academic Information

**Course:** Web Application Development Lab

**Lab:** Lab 4 – CRUD Application using Local Storage

---

# Author

**Udaya Raghavendra**