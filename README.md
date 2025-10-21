toytopia/
├── .env.local
├── .gitignore
├── README.md
├── index.html
├── package.json
├── vite.config.js
│
├── /public
│   ├── favicon.ico
│   ├── logo.png
│   └── toys-data.json              # Hosted data for popular toys (or link from imgbb)
│
├── /src
│   ├── main.jsx                    # Entry point
│   ├── App.jsx                     # Main app with <RouterProvider>
│   │
│   ├── /assets                     # Local images/icons
│   │   ├── logo.png
│   │   ├── banner1.png
│   │   └── banner2.png
│   │
│   ├── /firebase
│   │   └── firebase.config.js      # Firebase initialization using env variables
│   │
│   ├── /layouts
│   │   ├── MainLayout.jsx          # Contains Navbar + <Outlet /> + Footer
│   │   └── ProtectedRoute.jsx      # Wrapper for protected routes
│   │
│   ├── /components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Slider.jsx
│   │   ├── ToyCard.jsx
│   │   ├── Loader.jsx
│   │   └── ToastAlert.jsx          # Optional reusable toast or alert component
│   │
│   ├── /pages
│   │   ├── Home/
│   │   │   └── Home.jsx            # Contains slider + popular toys + extra sections
│   │   ├── Toys/
│   │   │   ├── ToyDetails.jsx      # Protected route for toy details
│   │   │   └── TryNowForm.jsx      # Sub-component for Try Now form
│   │   ├── Auth/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── ForgotPassword.jsx
│   │   ├── Profile/
│   │   │   └── MyProfile.jsx       # Protected route with updateProfile()
│   │   ├── Extra/
│   │   │   └── KidsCommunity.jsx   # Example of extra meaningful protected route
│   │   └── NotFound.jsx            # 404 page
│   │
│   ├── /hooks
│   │   └── useAuth.js              # Custom hook using onAuthStateChanged
│   │
│   ├── /context
│   │   └── AuthProvider.jsx        # Firebase Auth context for global state
│   │
│   ├── /routes
│   │   └── router.jsx              # All routes defined with createBrowserRouter()
│   │
│   ├── /utils
│   │   ├── setTitle.js             # Dynamic title setter
│   │   └── validators.js           # Password / form validation helpers
│   │
│   └── /styles
│       └── globals.css             # Tailwind imports and base styles
│
└── tailwind.config.js
