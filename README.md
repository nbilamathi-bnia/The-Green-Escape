
# The Green Escape

A full-stack farmhouse and cottage booking website developed
as part of a Web Development Internship.

The Green Escape provides a responsive booking platform where
users can register, authenticate, explore cottages, select
additional experiences, and confirm reservations.

## Project Status

Core full-stack implementation completed.
Functional integration and database access-control testing completed.

## Features

### User Authentication

- User registration
- Email verification
- Secure login and logout
- Password visibility toggle
- Persistent authentication sessions
- Protected booking and confirmation pages

### Cottage Booking

- Standard, Premium and Luxury cottages
- Check-in and check-out date selection
- Guest capacity validation
- Additional experience selection
- Dynamic booking price calculation
- Booking availability validation
- Double-booking prevention
- Database-generated booking references
- Persistent booking confirmation

### Additional Experiences

- Breakfast
- Barbecue
- Bonfire

Luxury Cottage includes complimentary breakfast.

## Cottage Details

| Cottage | Price per Night | Maximum Guests |
|---------|-----------------|----------------|
| Standard | INR 3,500 | 4 |
| Premium | INR 6,500 | 8 |
| Luxury | INR 12,000 | 12 |

## Technology Stack

### Frontend

- HTML5
- CSS3
- JavaScript
- Responsive web design
- CSS animations

### Backend

- Node.js
- Express.js
- Supabase JavaScript Client

### Database and Authentication

- Supabase
- PostgreSQL
- Supabase Authentication
- Row Level Security (RLS)
- Database triggers and constraints

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Chrome Developer Tools
- npm

## System Architecture

    User Browser
         |
         v
    HTML / CSS / JavaScript
         |
         +---- Node.js / Express
         |     Frontend hosting and health API
         |
         +---- Supabase JavaScript Client
                    |
                    +---- Supabase Authentication
                    |
                    +---- PostgreSQL Database
                               |
                               +---- profiles
                               +---- cottages
                               +---- bookings

Express serves the frontend and provides a health-check API.
The frontend communicates directly with Supabase for
authentication and database operations.

## Project Structure

    The-Green-Escape/
    |
    |-- frontend/
    |   |-- html/
    |   |   |-- login.html
    |   |   |-- allhouse.html
    |   |   |-- booking.html
    |   |   |-- standard.html
    |   |   |-- premium.html
    |   |   |-- luxury.html
    |   |   |-- confirmation.html
    |   |
    |   |-- css/
    |   |   |-- style.css
    |   |   |-- booking.css
    |   |
    |   |-- javascript/
    |   |   |-- script.js
    |   |   |-- auth.js
    |   |   |-- session.js
    |   |   |-- supabase-client.js
    |   |
    |   |-- images/
    |
    |-- backend/
    |   |-- server.js
    |   |-- package.json
    |   |-- package-lock.json
    |   |-- .env.example
    |
    |-- .gitignore
    |-- README.md

## Database Structure

### profiles

Stores registered customer profile information.

- User ID
- Full name
- Phone number
- Account creation timestamp

### cottages

Stores cottage information and booking configurations.

- Cottage ID
- Cottage name
- Price per night
- Maximum guest capacity
- Complimentary breakfast availability

### bookings

Stores customer reservation information.

- Booking ID
- User ID
- Cottage ID
- Unique booking reference
- Guest details
- Check-in and check-out dates
- Number of guests and nights
- Additional experiences
- Accommodation cost
- Additional experience cost
- Total booking amount
- Booking status
- Creation timestamp

## Security Implementation

- Supabase-managed authentication
- Email verification
- Authenticated session validation
- Row Level Security on all application tables
- User-specific profile access
- User-specific booking access
- Public read access to cottage information
- Database-side booking validation
- Database-side price calculation
- Overlapping reservation prevention
- Environment files excluded from version control
- No privileged Supabase keys required in frontend code

Cross-account booking isolation was tested to verify that
one authenticated customer cannot retrieve another
customer's reservation.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Internet connection
- Configured Supabase project

### 1. Clone the Repository

    git clone https://github.com/nbilamathi-bnia/The-Green-Escape.git

### 2. Navigate to the Backend

    cd The-Green-Escape
    cd backend

### 3. Install Dependencies

    npm install

### 4. Configure Environment Variables

Create a local .env file using .env.example as a template.

For Windows PowerShell:

    Copy-Item .env.example .env

Environment configuration:

    PORT=3000
    HOST=127.0.0.1
    NODE_ENV=development

### 5. Configure Supabase

The Supabase frontend configuration is located in:

    frontend/javascript/supabase-client.js

The application requires a Supabase project with the
appropriate database tables, authentication settings,
database triggers, constraints and RLS policies.

For an independent Supabase project, configure its project
URL and publishable key in the client configuration file
and recreate the required database schema and policies.

Never expose privileged or secret keys in frontend code.

### 6. Start the Application

Development mode:

    npm run dev

Standard start:

    npm start

### 7. Open the Website

    http://127.0.0.1:3000

## Backend Health Check

Endpoint:

    GET /api/health

URL:

    http://127.0.0.1:3000/api/health

Expected response:

    {
        "success": true,
        "message": "The Green Escape API is working"
    }

## Application Workflow

1. Register a customer account.
2. Verify the registered email address.
3. Log in to the application.
4. Explore available cottages.
5. Select a cottage.
6. Enter reservation details.
7. Select additional experiences.
8. Review the booking amount.
9. Confirm the reservation.
10. Store the reservation in Supabase.
11. Retrieve and display the booking confirmation.
12. Return to the cottage listing or log out.

## Testing

The following checks were completed during development:

- Frontend resource loading
- Backend health endpoint
- Supabase database connectivity
- User registration and email verification
- Login and logout
- Protected page access
- Booking insertion and retrieval
- Booking confirmation rendering
- Booking persistence after page refresh
- Overlapping booking rejection
- Row Level Security policy verification
- Cross-account booking isolation
- Git environment-file protection

## Current Limitations

- The application is currently configured for local execution.
- Online payment processing is not implemented.
- Administrative dashboard is not implemented.
- Each cottage category represents one bookable property.
- Independent Supabase setup requires recreating the
  database schema, triggers, constraints and policies.

## Future Enhancements

- Public website deployment
- Online payment gateway integration
- Administrative dashboard
- Customer booking history
- Booking cancellation and modification
- Automated booking confirmation emails
- Multiple properties within each cottage category
- Advanced availability calendar

## Developer

Ilamathi N.B.

Computer Science and Engineering

Web Development Internship Project

---

The Green Escape

Breathe. Relax. Reconnect.
