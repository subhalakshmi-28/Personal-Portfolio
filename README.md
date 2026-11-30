# Personal Portfolio Website

A full-stack Personal Portfolio Website developed to showcase my skills, projects, and technical interests. This project demonstrates the integration of frontend technologies, backend development, REST API integration, and MongoDB database management.

🌐 **Live Website:** https://personal-portfolio-ueku.netlify.app/

💻 **GitHub Repository:** https://github.com/subhalakshmi-28/Personal-Portfolio

---

## 🚀 Project Overview

The Personal Portfolio Website is designed to present my technical skills, projects, and professional profile through a clean, responsive, and user-friendly interface.

The frontend is developed using HTML, CSS, and JavaScript. The backend is powered by Node.js and Express.js, while MongoDB is used to store project details and contact messages.

## ✨ Features

- Responsive and modern website design
- Professional introduction and About section
- Skills showcase section
- Dynamic project display using MongoDB
- Backend API integration to fetch project details
- Contact form with backend integration
- GitHub and live project links
- Mobile-friendly layout
- REST API integration

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose
- MongoDB Atlas

### Tools & Deployment
- Visual Studio Code
- Git & GitHub
- Netlify – Frontend Hosting
- Render – Backend Hosting
- MongoDB Atlas – Cloud Database

## 📂 Project Structure

```text
Personal-Portfolio/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── projectController.js
│   │   └── contactController.js
│   ├── models/
│   │   ├── Project.js
│   │   └── Message.js
│   ├── routes/
│   │   ├── projectRoutes.js
│   │   └── contactRoutes.js
│   ├── middleware/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── index.html
│   ├── css/
│   │   ├── style.css
│   │   └── responsive.css
│   └── js/
│       ├── projects.js
│       ├── contact.js
│       └── main.js
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/subhalakshmi-28/Personal-Portfolio.git
```

### 2. Navigate to the Project Folder

```bash
cd Personal-Portfolio
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder and add:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the MongoDB URI with your own connection string. Never upload your actual database credentials to GitHub.

### 5. Start the Backend Server

```bash
node server.js
```

The backend server will run locally at:

```text
http://localhost:5000
```

### 6. Run the Frontend

Open `frontend/index.html` using VS Code Live Server or another local web server.

## 🔗 Live Deployment

- **Frontend:** https://personal-portfolio-ueku.netlify.app/
- **Backend API:** https://personal-portfolio-api-eshn.onrender.com/
- **GitHub Repository:** https://github.com/subhalakshmi-28/Personal-Portfolio

## 📚 What I Learned

Through this project, I gained practical experience in:

- Developing responsive web interfaces using HTML, CSS, and JavaScript
- Building REST APIs using Node.js and Express.js
- Connecting frontend applications with backend services
- Integrating MongoDB for data storage
- Fetching and displaying dynamic project information
- Handling contact form submissions through backend APIs
- Deploying frontend and backend applications
- Managing source code using Git and GitHub

## 🎯 Project Outcome

Successfully developed and deployed a full-stack Personal Portfolio Website by integrating frontend, backend, and database technologies into a live application.

This project strengthened my understanding of full-stack web development and provided valuable hands-on experience in building and deploying real-world web applications.

## 👩‍💻 Developer

**Subhalakshmi R**

B.E. Computer Science and Engineering (Cyber Security)

Aspiring Web Developer

---

⭐ Thank you for visiting my Personal Portfolio Website!

Feel free to explore the live website and GitHub repository.
