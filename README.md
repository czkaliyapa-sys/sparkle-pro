# Sparkle Pro API

A simple PHP backend API for the Sparkle Pro e-commerce platform with Stripe integration.

## Setup

1. Install dependencies:
   ```bash
   composer install
   ```

2. Configure your Stripe keys in `index.php`:
   - Replace `pk_test_your_publishable_key_here` with your Stripe publishable key
   - Replace `sk_test_your_secret_key_here` with your Stripe secret key

## API Endpoints

### Gadgets
- `GET /api/gadgets` - Get all gadgets
- `GET /api/gadgets/{id}` - Get specific gadget by ID

### Payments
- `POST /api/payments/create-checkout-session` - Create Stripe checkout session
- `GET /api/payments/session/{sessionId}` - Get payment session details

### Authentication (Basic)
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/google` - Google OAuth

### Health Check
- `GET /api/health` - API health status

## Features

- ✅ CORS enabled for cross-origin requests
- ✅ Stripe PHP SDK integration
- ✅ JSON-based gadget data storage
- ✅ Error handling and validation
- ✅ RESTful API design

## Frontend Integration

The frontend is configured to use `https://www.sparkle-pro.co.uk/api` as the base URL.

## Files

- `index.php` - Main API router and handlers
- `gadgets.json` - Product data storage
- `composer.json` - PHP dependencies
- `vendor/` - Composer packages (auto-generated)