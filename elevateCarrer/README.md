# Elevate Career - Django REST API with Frontend

A Django-based web application with REST API for managing jobs, classes, and tasks.

## Features

- **Job Portal**: Post and view job listings
- **Classes**: Create and manage classes
- **Workspace**: Add and track tasks

## Setup Instructions

### Prerequisites

- Python 3.8 or higher
- pip (Python package installer)

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd elevateCarrer
   ```

2. **Create a virtual environment (recommended):**
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment:**
   - On Windows:
     ```bash
     venv\Scripts\activate
     ```
   - On macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Run database migrations:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

6. **Create a superuser (optional, for admin access):**
   ```bash
   python manage.py createsuperuser
   ```

7. **Run the development server:**
   ```bash
   python manage.py runserver
   ```

8. **Access the application:**
   - Frontend: http://localhost:8000/
   - Admin Panel: http://localhost:8000/admin/
   - API Endpoints:
     - Jobs: http://localhost:8000/api/jobs/
     - Classes: http://localhost:8000/api/classes/
     - Tasks: http://localhost:8000/api/tasks/

## Project Structure

```
elevateCarrer/
├── elevateCarrer/          # Django project settings
│   ├── settings.py         # Project configuration
│   ├── urls.py             # Main URL routing
│   └── ...
├── api/                     # API application
│   ├── models.py           # Database models
│   ├── views.py            # API views and frontend view
│   ├── serializers.py      # DRF serializers
│   └── urls.py             # API URL routing
├── frontend/                # Frontend files
│   ├── index.html          # Main HTML file
│   ├── style.css           # Stylesheet
│   └── script.js           # JavaScript logic
├── manage.py               # Django management script
└── requirements.txt        # Python dependencies
```

## API Endpoints

All endpoints support GET (list), POST (create), GET (retrieve), PUT (update), PATCH (partial update), and DELETE operations.

- `/api/jobs/` - Job management
- `/api/classes/` - Class management
- `/api/tasks/` - Task management

## Technologies Used

- Django 3.2.25
- Django REST Framework 3.14.0
- django-cors-headers 4.3.1
- SQLite (default database)
