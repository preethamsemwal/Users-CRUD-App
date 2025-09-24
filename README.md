# Users CRUD App (Card UI)

A **React CRUD application** to manage users, featuring a **card-based layout** with search, filters, pagination, and toast notifications.

---

## Features

- **Add, Edit, Delete Users** – Manage user details in a simple form.
- **Search & Filter** – Search users by name, email, or department, and apply advanced filters.
- **Pagination** – Easily navigate large datasets.
- **Responsive Card Layout** – Modern, colorful, and responsive UI instead of tables.
- **Modal Forms** – Reusable modals for Add/Edit user and filters.
- **Toast Notifications** – Feedback on user actions like add, update, delete.
- **Reusable Components** – Header, UserCard, UserList, Pagination, Modal, and Toast.

---

## Tech Stack

- React.js (Functional components + hooks)
- Axios (API requests)
- CSS (Colorful, modern styling)
- JSONPlaceholder API (Mock data for demonstration)

---

## Project Structure

users-crud-card-app/
├─ public/
├─ src/
│ ├─ components/
│ │ ├─ Header.js
│ │ ├─ Header.css
│ │ ├─ UserCard.js
│ │ ├─ UserCard.css
│ │ ├─ UserList.js
│ │ ├─ UserList.css
│ │ ├─ Pagination.js
│ │ ├─ Pagination.css
│ │ ├─ Modal.js
│ │ ├─ Modal.css
│ │ └─ Toast.js
│ │ └─ Toast.css
│ ├─ App.js
│ ├─ App.css
│ └─ index.js
├─ package.json
└─ README.md

yaml
Copy code

---

## Installation & Setup

1. **Clone the repository**

```bash
Clone the repository 
Install dependencies

npm install
Run the application

npm start
Open http://localhost:3000 in your browser.

