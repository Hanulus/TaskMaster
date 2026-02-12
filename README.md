# TaskMaster - Complete Task Management System

Full-stack task management application with REST API backend and responsive frontend.

## Team

- **Chingiz** - Authentication & User Management
- **Kaysar** - Task Management & Validation
- **Sultan** - RBAC, Email Service & Deployment

## Project Structure

```
taskmaster/
├── backend/              # Node.js REST API
│   ├── config/          # Database & Email config
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth, validation, RBAC
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── utils/           # Email scheduler
│   ├── server.js        # Entry point
│   ├── package.json     # Dependencies
│   └── .env             # Environment variables
├── frontend/            # HTML/CSS/JS UI
│   ├── *.html          # Pages
│   ├── css/            # Styles
│   └── js/             # Client logic
└── README.md           # This file
```

## Features

### Backend (REST API)
- ✅ JWT authentication
- ✅ User registration & login
- ✅ Task CRUD with filtering
- ✅ Role-based access control (User/Premium/Admin)
- ✅ Email notifications (Brevo)
- ✅ Dashboard statistics
- ✅ Comment system
- ✅ Rate limiting
- ✅ Automated email scheduler

### Frontend (Web UI)
- ✅ User registration & login
- ✅ Dashboard with statistics
- ✅ Task management interface
- ✅ Profile & preferences
- ✅ Responsive design
- ✅ Real-time updates

## Quick Start

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment

The `.env` file is already configured with working credentials:
- MongoDB Atlas connection
- Brevo SMTP settings
- JWT secret

**No changes needed for testing!**

### 3. Start Backend

```bash
cd backend
npm run dev
```

Backend runs on: `http://localhost:5000`

You should see:
```
MongoDB Connected: cluster0.v1dv9on.mongodb.net ✅
🚀 Server running on port 5000
```

### 4. Open Frontend

**Option A - Direct (simple):**
- Just open `frontend/index.html` in your browser

**Option B - Local server (recommended):**
```bash
cd frontend
python -m http.server 8000
# Then visit: http://localhost:8000
```

### 5. Test the Application

1. Register a new user at `register.html`
2. Login at `login.html`
3. Create tasks at `tasks.html`
4. View dashboard at `dashboard.html`

## API Documentation

### Authentication (Chingiz)

```http
POST /api/auth/register    # Register new user
POST /api/auth/login       # Login user
GET  /api/users/profile    # Get current user
PUT  /api/users/profile    # Update profile
```

### Tasks (Kaysar)

```http
GET    /api/tasks               # Get all user tasks
POST   /api/tasks               # Create new task
GET    /api/tasks/:id           # Get task by ID
PUT    /api/tasks/:id           # Update task
DELETE /api/tasks/:id           # Delete task
GET    /api/tasks/search?q=...  # Search tasks
```

### Dashboard (Kaysar)

```http
GET /api/dashboard    # Get statistics
```

### Comments (Kaysar)

```http
GET    /api/comments/:taskId    # Get task comments
POST   /api/comments/:taskId    # Add comment
DELETE /api/comments/:id        # Delete comment
```

### Preferences (Sultan)

```http
GET /api/preferences    # Get user preferences
PUT /api/preferences    # Update preferences
```

### Admin (Sultan)

```http
GET    /api/admin/users          # Get all users
GET    /api/admin/users/:id      # Get user by ID
PUT    /api/admin/users/:id/role # Update user role
DELETE /api/admin/users/:id      # Delete user
GET    /api/admin/tasks          # Get all tasks
GET    /api/admin/stats          # System statistics
```

## Deployment

### Backend (Render)

1. Create account at [Render](https://render.com)
2. Connect GitHub repository
3. Create new Web Service
4. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add environment variables from `.env`
6. Deploy

### Frontend (GitHub Pages)

1. Push code to GitHub
2. Go to repository Settings → Pages
3. Configure:
   - **Source:** Deploy from a branch
   - **Branch:** `main`
   - **Folder:** `/frontend`
4. Save

Your frontend will be at: `https://username.github.io/repository-name/`

**Important:** Update `frontend/js/config.js` with deployed backend URL:

```javascript
const API_URL = 'https://your-app.onrender.com/api';
```

## Technologies

**Backend:**
- Node.js & Express
- MongoDB & Mongoose
- JWT authentication
- Bcrypt password hashing
- Nodemailer + Brevo
- Joi validation
- Node-cron

**Frontend:**
- HTML5
- CSS3 (Responsive)
- Vanilla JavaScript
- Fetch API

## Team Contributions

### Chingiz
- User authentication system
- JWT token management
- User profile management
- Auth middleware
- Password hashing

### Kaysar
- Task CRUD operations
- Input validation (Joi)
- Dashboard statistics
- Comment system
- Search functionality
- Task filtering

### Sultan
- Role-based access control
- Email service integration
- Automated email scheduler
- Admin panel
- User preferences
- Rate limiting
- Deployment configuration

## Testing

### Postman Collection

Import `backend/TaskMaster.postman_collection.json` into Postman for API testing.

### Manual Testing

1. **Register:** Create account via frontend
2. **Login:** Get JWT token
3. **Create Tasks:** Add new tasks
4. **Dashboard:** View statistics
5. **Profile:** Update preferences

## Troubleshooting

### Backend won't start

```bash
# Make sure you're in backend folder
cd backend

# Install dependencies
npm install

# Start server
npm run dev
```

### MongoDB connection error

- Check `.env` has correct `MONGODB_URI`
- Verify MongoDB Atlas Network Access allows `0.0.0.0/0`
- Confirm user credentials in MongoDB Atlas

### Frontend shows "Network error"

- Ensure backend is running on `http://localhost:5000`
- Check `frontend/js/config.js` has correct `API_URL`
- Open browser console (F12) to see error details

## License

MIT

## Support

For issues or questions, contact the team members.
