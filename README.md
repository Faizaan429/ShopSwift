# ShopSwift 🛒⚡

ShopSwift is a modern, fast, and fully-featured E-commerce application built using the MERN stack (MongoDB, Express.js, React, Node.js). It provides a seamless shopping experience with a clean UI, user authentication, and product management.

## Features

- **Modern User Interface:** Built with React and styled for a responsive, premium shopping experience.
- **Product Catalog:** Browse a curated list of tech and lifestyle accessories.
- **Shopping Cart:** Add, remove, and manage item quantities easily.
- **User Authentication:** Secure login and registration system using JWT.
- **Robust Backend:** RESTful API built with Express.js and Node.js.
- **Database:** MongoDB for flexible and scalable data storage.

## Tech Stack

### Frontend
- **React.js:** UI component library.
- **React Router:** For seamless navigation.
- **Axios:** For making API requests to the backend.
- **Tailwind CSS:** Utility-first CSS framework for rapid UI development.

### Backend
- **Node.js & Express.js:** Server and API framework.
- **MongoDB & Mongoose:** Database and Object Data Modeling (ODM).
- **JWT (JSON Web Tokens):** For secure authentication.
- **Bcrypt.js:** For password hashing.

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (Local instance or Atlas cluster)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Faizaan429/ShopSwift.git
   cd ShopSwift
   ```

2. **Install Backend Dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies:**
   ```bash
   cd ../frontend
   npm install
   ```

### Configuration

1. **Backend Environment Variables:**
   Create a `.env` file in the `backend` directory and add the following:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/shopswift  # Or your MongoDB Atlas URI
   JWT_SECRET=your_jwt_secret_key
   ```

2. **Frontend Environment Variables:**
   Create a `.env` file in the `frontend` directory and add the following:
   ```env
   REACT_APP_API=http://localhost:5000  # Points to your backend API
   ```

### Running the Application

1. **Start the Backend Server:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Start the Frontend Development Server:**
   ```bash
   cd frontend
   npm start
   ```

The application will be available at `http://localhost:3000` (or `http://localhost:3001` depending on your port availability).

### Database Seeding
To populate the database with sample products, run the following command from the `backend` directory:
```bash
npm run seed
```

## License
This project is open-source and available under the MIT License.
