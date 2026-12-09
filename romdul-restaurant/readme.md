# 🌿 Romdul Restaurant

### Cambodian Restaurant Website & Management System

Preserving Cambodian Flavors, Creating Memorable Experiences. A modern and elegant restaurant platform built with HTML, CSS, and Vanilla JavaScript.
---

## 📌 1. Project Overview

**Romdul Restaurant** is a Cambodian restaurant website and management system designed to provide customers with a convenient dining experience and simplify restaurant management.

The application consists of two separate user interfaces:

- **Guest Interface:** Allows customers to explore the restaurant, browse food menus, place orders, and make table reservations.
- **Admin Interface:** Allows one administrator to manage food products, customer orders, reservations, customer information, and business reports.

The application uses browser **LocalStorage** to store and manage data without requiring a backend server or database.

## 🎯 2. Project Objectives

- Establish a professional online presence for a Cambodian restaurant.
- Provide a user-friendly food browsing and ordering experience.
- Allow customers to make table reservations.
- Provide an administrative interface for managing restaurant operations.
- Maintain a modular and organized project structure.
- Demonstrate frontend development and browser-based data management.

## ✨ 3. Core Features

### 3.1 Guest Interface

| Feature            | Description                                         |
| ------------------ | --------------------------------------------------- |
| Homepage           | Display restaurant information and featured content |
| Food Menu          | Browse food categories, descriptions, and prices    |
| Online Ordering    | Add food products to the shopping cart              |
| Shopping Cart      | Update quantities and calculate order totals        |
| Table Reservation  | Submit table reservation information                |
| About Us           | Display restaurant background and story             |
| Contact & Location | Display restaurant contact information and location |
| Order Confirmation | Display submitted order details                     |

### 3.2 Admin Interface

| Feature                | Description                               |
| ---------------------- | ----------------------------------------- |
| Admin Login            | Demo administrator login interface        |
| Dashboard              | Display restaurant operational statistics |
| Product Management     | Add, view, edit, and delete food products |
| Order Management       | View and update customer order statuses   |
| Reservation Management | View and manage table reservations        |
| Customer Management    | View customer information                 |
| Reports                | Display sales and business summaries      |

**Administrator Policy:** The system has one administrator account with full management permissions. No additional staff or administrator accounts are included.

## 🏗️ 4. System Architecture

```text
                 ROMDUL RESTAURANT
                         |
             +-----------+-----------+
             |                       |
       GUEST INTERFACE          ADMIN INTERFACE
             |                       |
       Public Website           Management Panel
             |                       |
       - Homepage                - Login
       - Food Menu               - Dashboard
       - Shopping Cart           - Products
       - Online Orders           - Orders
       - Reservations            - Reservations
       - Contact                 - Customers
                                 - Reports
             |                       |
             +-----------+-----------+
                         |
                  SHARED JAVASCRIPT
                         |
                  LOCAL STORAGE
                         |
              BROWSER-BASED DATA
```

### Architecture Principles

- **Separation of Concerns:** HTML, CSS, and JavaScript have separate responsibilities.
- **Modularity:** Each feature is organized into independent files.
- **Reusability:** Shared utilities prevent unnecessary code duplication.
- **Consistency:** Guest and Admin interfaces follow their own design systems.
- **Maintainability:** A clear folder structure makes future development easier.

## 📁 5. Project Structure

```text
romdul-restaurant/
│
├── index.html
│
├── guest/
│   ├── index.html
│   ├── pages/
│   │   ├── menu.html
│   │   ├── about.html
│   │   ├── cart.html
│   │   ├── reservation.html
│   │   ├── contact.html
│   │   └── order-confirmation.html
│   │
│   ├── css/
│   │   └── guest.css
│   │
│   └── js/
│       ├── guest.js
│       ├── menu.js
│       ├── cart.js
│       └── reservation.js
│
├── admin/
│   ├── index.html
│   ├── pages/
│   │   ├── dashboard.html
│   │   ├── products.html
│   │   ├── orders.html
│   │   ├── reservations.html
│   │   ├── customers.html
│   │   └── reports.html
│   │
│   ├── css/
│   │   └── admin.css
│   │
│   └── js/
│       ├── auth.js
│       ├── dashboard.js
│       ├── products.js
│       ├── orders.js
│       ├── reservations.js
│       ├── customers.js
│       └── reports.js
│
├── shared/
│   ├── css/
│   │   ├── variables.css
│   │   └── reset.css
│   │
│   ├── js/
│   │   ├── storage.js
│   │   └── utils.js
│   │
│   └── assets/
│       ├── images/
│       ├── icons/
│       └── fonts/
│
├── data/
│   └── products.js
│
└── README.md
```

## 💻 6. Technology Stack

| Technology         | Purpose                                 |
| ------------------ | --------------------------------------- |
| HTML5              | Website structure and content           |
| CSS3               | Styling, layouts, and responsive design |
| Vanilla JavaScript | Application logic and interactions      |
| LocalStorage       | Browser-based data persistence          |
| Git                | Version control                         |
| GitHub             | Source code repository                  |

### Development Tools

- Visual Studio Code
- Live Server
- Git and GitHub
- Browser Developer Tools

**Technology Restrictions:**

This project uses only HTML, CSS, and Vanilla JavaScript as programming technologies.

The following are not included:

- Node.js
- Express.js
- PHP
- MySQL
- External backend services
- Frontend frameworks such as React or Vue

## 💾 7. Data Management – LocalStorage

The application uses browser LocalStorage to retain data between page refreshes.

### Storage Keys

| Key                   | Description                 |
| --------------------- | --------------------------- |
| `romdul_products`     | Restaurant food products    |
| `romdul_orders`       | Customer orders             |
| `romdul_reservations` | Table reservations          |
| `romdul_customers`    | Customer records            |
| `romdul_admin`        | Demo administrator settings |
| `romdul_cart`         | Shopping cart information   |

### Data Flow

1. Guests interact with the website.
2. JavaScript processes customer actions.
3. Information is stored in LocalStorage.
4. The Admin interface reads the stored information.
5. The administrator manages the restaurant data.
6. Changes are reflected in the shared browser storage.

**Important:** LocalStorage is browser-specific and can be inspected or modified by users. It is suitable for demonstrations and local prototypes, not secure production authentication or sensitive customer information. Different devices and browsers do not automatically share data.

## 🎨 8. Design Guidelines

**Design Direction:** Modern Elegant

The visual identity combines Cambodian cultural inspiration with contemporary restaurant design.

| Design Element  | Specification                     |
| --------------- | --------------------------------- |
| Primary Color   | Deep Forest Green                 |
| Secondary Color | Warm Gold                         |
| Background      | Warm Cream                        |
| Typography      | Noto Serif Khmer                  |
| Body Font       | Battambang                        |
| Layout          | Clean, spacious, responsive       |
| Language        | Khmer                             |
| Guest UI        | Elegant restaurant experience     |
| Admin UI        | Professional management dashboard |


## 🔄 9. Development Roadmap

| Phase | Development Task                    | Status          |
| ----- | ----------------------------------- | --------------- |
| 01    | Project planning and architecture   | Completed       |
| 02    | Folder structure                    | Planned         |
| 03    | Shared CSS and JavaScript utilities | Pending         |
| 04    | Guest homepage                      | Initial version |
| 05    | Food menu                           | Pending         |
| 06    | Shopping cart                       | Pending         |
| 07    | Online ordering                     | Pending         |
| 08    | Table reservation                   | Pending         |
| 09    | Admin login interface               | Pending         |
| 10    | Admin dashboard                     | Pending         |
| 11    | Product management                  | Pending         |
| 12    | Order management                    | Pending         |
| 13    | Reservation management              | Pending         |
| 14    | Customer management                 | Pending         |
| 15    | Reports and statistics              | Pending         |
| 16    | Testing and final optimization      | Pending         |

## ⚠️ 10. Project Limitations

Because the application uses only frontend technologies and LocalStorage:

- Data is stored separately in each browser.
- Data is not synchronized across devices.
- Clearing browser storage can permanently remove application data.
- Administrator authentication is only a demonstration and is not secure.
- Orders and reservations are not automatically transmitted to restaurant staff.
- No centralized database or server-side validation is available.

The system is intended for academic demonstration, frontend development practice, and local prototyping.

## 👨‍💻 11. Project Information

| Field                  | Details                                |
| ---------------------- | -------------------------------------- |
| Project Name           | Romdul Restaurant                      |
| Project Type           | Restaurant Website & Management System |
| Business Type          | Cambodian Restaurant                   |
| User Interfaces        | Guest & Admin                          |
| Administrator Accounts | One                                    |
| Primary Language       | Khmer                                  |
| Design Style           | Modern Elegant                         |
| Frontend               | HTML5, CSS3, JavaScript                |
| Data Storage           | Browser LocalStorage                   |
| Backend                | Not included                           |
| Database               | Not included                           |

---

🌿 Romdul Restaurant
Preserving Cambodian Flavors, Creating Memorable Experiences.
Built with HTML, CSS & Vanilla JavaScript.
