# 🧸 ToySqueeze – A Wonderland for Kids' Toys

<div align="center">

[![Live Site](https://img.shields.io/badge/Live-Website-ff69b4?style=for-the-badge&logo=firebase)](https://toysqueeze-e2756.web.app/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/nimostic/ToySqueeze)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)

</div>

<br />

**ToySqueeze** is a vibrant and playful online marketplace designed to connect families with the best local toy sellers. It creates a digital space where parents can browse high-quality toys, view detailed information, and engage with sellers. The platform emphasizes a user-friendly experience with secure authentication, responsive design, and interactive elements.

---

## 🚀 Key Features

### 🎨 User Interface & Experience
* **Responsive Design:** Fully optimized for Mobile, Tablet, and Desktop devices.
* **Interactive Slider:** Engaging banner slider (Swiper/DaisyUI) showcasing featured toys.
* **Dynamic Page Titles:** The browser tab title changes dynamically based on the current route.
* **Animations:** Smooth transitions and animations for an engaging user experience.
* **404 Page:** A custom, playful "Not Found" page for invalid routes.

### 🔐 Authentication & Security
* **Secure Login:** Email/Password login and Google Social Login.
* **Registration:** User registration with password validation (Uppercase, Lowercase, Length check).
* **Show/Hide Password:** Toggle visibility for password fields.
* **Forgot Password:** Functional password reset feature that redirects to Gmail.
* **Protected Routes:** Vital pages (like Toy Details and Profile) are protected and accessible only to logged-in users.
* **Firebase Auth:** Secure session management with persistence on reload.

### 🛍️ Core Functionality
* **Popular Toys:** A dedicated section displaying top-rated toys with details like price, rating, and availability.
* **Toy Details:** A protected detailed view for every toy, featuring a "Try Now" simulation form.
* **User Profile:** Users can view and update their profile information (Name and Photo URL) using Firebase's `updateProfile`.
* **Notifications:** Custom Toast alerts (SweetAlert2/Toastify) for success and error messages (no default browser alerts).

---

## 🛠️ Tech Stack

| Category | Technologies Used |
| :--- | :--- |
| **Frontend** | React.js, React Router DOM |
| **Styling** | Tailwind CSS, DaisyUI |
| **Backend / Auth** | Firebase Authentication, Firebase Hosting |
| **Data Visualization** | JSON Data |
| **Tools** | Vite, ESLint, NPM |

---

## 📦 NPM Packages Used

* `react-router-dom`: For dynamic routing and navigation.
* `firebase`: For authentication and deployment.
* `swiper`: For the interactive home page slider.
* `sweetalert2` / `react-toastify`: For beautiful popup notifications.
* `localforage` & `match-sorter`: For efficient data handling.

---

## 💻 Local Setup Guide

Follow these steps to run the project locally on your machine.

**1. Clone the repository**
```bash
git clone [https://github.com/nimostic/ToySqueeze.git](https://github.com/nimostic/ToySqueeze.git)
cd ToySqueeze

**2. Install dependencies**
npm install
3. Configure Environment Variables Create a .env.local file in the root directory and add your Firebase configuration keys:
VITE_apiKey=your_api_key
VITE_authDomain=your_auth_domain
VITE_projectId=your_project_id
VITE_storageBucket=your_storage_bucket
VITE_messagingSenderId=your_messaging_sender_id
VITE_appId=your_app_id

4. Run the project
npm run dev
## 📬 Contact

If you have any questions or feedback, feel free to reach out!

- **Live Link:** [https://toysqueeze-e2756.web.app/](https://toysqueeze-e2756.web.app/)
- **GitHub Repo:** [https://github.com/nimostic/ToySqueeze](https://github.com/nimostic/ToySqueeze)
- **Profile:** [nimostic](https://github.com/nimostic)
