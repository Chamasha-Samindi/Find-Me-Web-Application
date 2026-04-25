# Find Me - Lost and Found Platform

## 📖 Overview
**Find Me** is a comprehensive, full-stack web application designed to bridge the gap between people who have lost their belongings and those who have found them. It provides a centralized, easy-to-use platform where users can report lost items, post found items, and securely connect to return property to its rightful owners. 

## ✨ Key Features
*   **User Authentication:** Secure registration and login system with JWT authentication to protect user data.
*   **Report Lost Items:** Users can submit detailed reports of items they have lost, including descriptions, categories, date lost, and location.
*   **Report Found Items:** Finders can list items they've discovered to help locate the original owner.
*   **Interactive Mapping:** Integrated with **Leaflet** to pinpoint exact locations where items were lost or found, making it easier to track and search geographically.
*   **Image Uploads:** Users can upload images of items (powered by Multer) to provide clear visual identification.
*   **Item Details & Comments:** Comprehensive item view pages with a built-in commenting system for users to communicate and ask questions.
*   **Ownership Validation:** A dedicated, secure flow to validate the ownership of a found item before it is returned, preventing fraudulent claims.
*   **User Dashboard/Profile:** A personalized profile space where users can manage and track their reported lost and found items.

## 🛠️ Tech Stack

**Frontend**
*   **React.js** (Bootstrapped with Vite for fast performance)
*   **React Router DOM** (Client-side routing)
*   **React-Leaflet** (Interactive maps)
*   **React Icons**

**Backend**
*   **Node.js** & **Express.js** (RESTful API architecture)
*   **MySQL** (Relational database management)
*   **JSON Web Tokens (JWT)** & **Bcrypt.js** (Security and Authentication)
*   **Multer** (Handling multipart/form-data for image uploads)

## 🚀 Getting Started

Follow these instructions to set up the project locally on your machine.

### Prerequisites
*   [Node.js](https://nodejs.org/) (v16 or higher recommended)
*   [MySQL Server](https://dev.mysql.com/downloads/mysql/) installed and running locally.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/find-me.git
    cd find-me
    ```

2.  **Install dependencies:**
    This project is structured with a root `package.json` that manages both the client and server. Run the following command from the root directory to install all dependencies:
    ```bash
    npm run install-all
    ```
    *(This runs `npm install` for the root, `client`, and `server` folders).*

3.  **Environment Configuration:**
    Create a `.env` file in the `server` directory (`server/.env`) and add your configuration details:
    ```env
    PORT=5000
    # MySQL Database Configuration
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=your_mysql_password
    DB_NAME=find_me_db
    
    # JWT Secret for Authentication
    JWT_SECRET=your_super_secret_jwt_key
    ```

4.  **Database Setup:**
    *   Open your MySQL client (e.g., MySQL Workbench, phpMyAdmin, or terminal).
    *   Create a new database matching the `DB_NAME` in your `.env` file: `CREATE DATABASE find_me_db;`
    *   Execute the SQL script located at `server/database_schema.sql` to generate the required tables.

5.  **Run the Application:**
    From the root directory, start both the frontend and backend servers concurrently:
    ```bash
    npm start
    ```
    *   The frontend will be running at `http://localhost:5173`
    *   The backend API will be running at `http://localhost:5000`

## 📂 Project Structure
*   `/client`: Contains the React frontend code (pages, components, assets).
*   `/server`: Contains the Node.js/Express backend code (controllers, models, routes, middleware).

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page if you want to contribute.

## 📝 License
This project is licensed under the ISC License.
