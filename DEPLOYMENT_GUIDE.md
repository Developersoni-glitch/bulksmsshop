# Laravel App Deployment Guide

## App Details
- **Framework:** Laravel 12 + React + Inertia.js + Tailwind CSS
- **PHP Version:** 8.2+
- **Database:** SQLite (default) / MySQL

---

## Step 1: Server Requirements
- PHP 8.2 or higher
- Composer
- Node.js & npm
- Web Server (Apache/Nginx) or XAMPP/WAMP
- Database (SQLite/MySQL)

---

## Step 2: Environment Setup

Create/edit `.env` file:

```
APP_NAME=YourAppName
APP_ENV=production
APP_DEBUG=false
APP_URL=http://localhost

# Database (SQLite - default)
DB_CONNECTION=sqlite

# OR MySQL
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=your_database_name
DB_USERNAME=root
DB_PASSWORD=your_password
```

---

## Step 3: Install Dependencies

```bash
# PHP dependencies
composer install --optimize-autoloader --no-dev

# Node.js dependencies
npm install

# Production build
npm run build
```

---

## Step 4: Generate Application Key

```bash
php artisan key:generate
```

---

## Step 5: Database Migration

```bash
php artisan migrate --force

# Seed data if needed
php artisan db:seed
```

---

## Step 6: Create Storage Link

```bash
php artisan storage:link
```

---

## Step 7: Clear Cache

```bash
php artisan optimize:clear
php artisan config:clear
php artisan cache:clear
php artisan view:clear
```

---

## Step 8: Run the App

### Using XAMPP:
1. Start Apache & MySQL in XAMPP Control Panel
2. Put project in `htdocs` folder
3. Visit `http://localhost/my-project/public`

### Using Built-in Server:
```bash
php artisan serve
```
Then visit `http://127.0.0.1:8000`

---

## Quick Deploy Commands:

```bash
composer install --optimize-autoloader --no-dev
npm install
npm run build
php artisan key:generate
php artisan migrate --force
php artisan storage:link
php artisan optimize
```

---

## Production Tips:
- Set `APP_DEBUG=false`
- Always use `npm run build` (not `npm run dev`)
- Clear cache after deployment

## Deployment Platforms:
- **Railway/Render/VPS:** Git push karo aur build commands set karo
- Build: `composer install && npm install && npm run build`
- Start: `php artisan serve --host=0.0.0.0 --port=$PORT`
