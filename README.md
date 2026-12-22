# The Green Escape

A full-stack farmhouse and cottage booking application that provides
a seamless accommodation discovery, authentication, reservation,
and booking confirmation experience.

## Live Deployment

- Website: https://the-green-escape.vercel.app
- GitHub: https://github.com/nbilamathi-bnia/The-Green-Escape
- Frontend Hosting: Vercel
- Backend Services: Supabase

## Project Status

Development, database integration, authentication, production build,
deployment, and integration testing have been completed.

## Features

### Authentication

- User registration
- Email verification
- Secure login and logout
- Persistent authentication sessions
- Protected application pages
- User profile management at the database level

### Cottage Discovery

- Standard Cottage
- Premium Cottage
- Luxury Cottage
- Accommodation descriptions
- Responsive cottage listings
- Individual cottage booking pages

### Booking System

- Check-in and check-out date selection
- Guest capacity validation
- Dynamic accommodation pricing
- Optional breakfast, barbecue, and bonfire experiences
- Automatic booking price calculation
- Database-level booking validation
- Overlapping reservation prevention
- Unique booking references
- Persistent booking confirmation

## Cottage Pricing

| Cottage | Price per Night | Maximum Guests |
|---------|-----------------|----------------|
| Standard | INR 3,500 | 4 |
| Premium | INR 6,500 | 8 |
| Luxury | INR 12,000 | 12 |

Breakfast is complimentary for Luxury Cottage bookings.

## Technology Stack

| Layer | Technology |
|-------|------------|
| Frontend | HTML5, CSS3, JavaScript |
| Local Server | Node.js, Express.js |
| Authentication | Supabase Auth |
| Database | PostgreSQL |
| Database Security | Row Level Security |
| Build System | Custom Node.js Build Script |
| Hosting | Vercel |
| Version Control | Git and GitHub |

## System Architecture

```mermaid
flowchart TD
    A[GitHub Repository] --> B[Vercel Build Process]
    C[Vercel Environment Variables] --> B
    B --> D[Custom build.cjs Script]
    D --> E[Generated dist Directory]
    E --> F[Deployed Frontend]
    F --> G[Supabase Authentication]
    F --> H[Supabase PostgreSQL]
    H --> I[Row Level Security]
    H --> J[Booking Validation and Constraints]
```

The frontend communicates directly with Supabase for authentication
and database operations.

Express.js serves the generated frontend locally and provides
a health-check API for local development.

The Express server is not part of the current Vercel deployment.

## Project Structure

```text
The-Green-Escape/
|
|-- backend/
|   |-- .env.example
|   |-- package.json
|   |-- package-lock.json
|   |-- server.js
|
|-- frontend/
|   |-- css/
|   |   |-- style.css
|   |   |-- booking.css
|   |
|   |-- html/
|   |   |-- login.html
|   |   |-- allhouse.html
|   |   |-- booking.html
|   |   |-- standard.html
|   |   |-- premium.html
|   |   |-- luxury.html
|   |   |-- confirmation.html
|   |
|   |-- images/
|   |
|   |-- javascript/
|   |   |-- auth.js
|   |   |-- session.js
|   |   |-- script.js
|   |   |-- supabase-client.js
|   |
|   |-- .env.example
|   |-- build.cjs
|   |-- vercel.json
|   |-- dist/ (generated and ignored by Git)
|
|-- .gitignore
|-- README.md
```

## Database Structure

### Profiles

Stores user profile information associated with authenticated users.

### Cottages

Stores cottage information, nightly pricing, maximum guest capacity,
and complimentary breakfast availability.

### Bookings

Stores reservation details, guest information, selected experiences,
booking references, calculated prices, and booking status.

## Security Implementation

- Supabase email authentication
- Email verification
- Authenticated session validation
- Row Level Security on application tables
- User-specific profile and booking access
- Restricted database permissions
- Database-level booking price calculation
- Guest capacity and date validation
- Overlapping booking prevention
- Environment-based frontend configuration
- Git exclusion of local environment files
- Git exclusion of generated production files
- Restricted access to source configuration files in production

Supabase publishable keys are designed for browser applications.
They are included in the generated frontend client and are not
treated as secret credentials.

Database access is controlled through authentication, database
permissions, and Row Level Security policies.

Privileged Supabase secret keys, service-role keys, and database
passwords must never be included in frontend code.

## Local Development Setup

### Prerequisites

- Node.js 24.x recommended
- npm
- Git
- Configured Supabase project

### 1. Clone the Repository

```bash
git clone https://github.com/nbilamathi-bnia/The-Green-Escape.git
cd The-Green-Escape
```

### 2. Configure Frontend Environment

Using PowerShell:

```powershell
Copy-Item frontend/.env.example frontend/.env
```

Update frontend/.env:

```dotenv
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

Use the publishable key associated with your Supabase project.

### 3. Configure Backend Environment

```powershell
Copy-Item backend/.env.example backend/.env
```

Expected backend configuration:

```dotenv
PORT=3000
HOST=127.0.0.1
NODE_ENV=development
```

### 4. Configure Supabase

An independent Supabase project requires the application's
database tables, cottage records, authentication configuration,
database functions, triggers, constraints, permissions, and
Row Level Security policies.

The complete database migration is not currently included
in this repository.

### 5. Install Dependencies

```bash
cd backend
npm install
```

### 6. Start the Application

```bash
npm run dev
```

The predev lifecycle script automatically generates the frontend
production build before starting the Express server.

Open:

http://127.0.0.1:3000

To start without watch mode:

```bash
npm start
```

The prestart lifecycle script also generates the frontend build.

### Health Check API

```http
GET http://127.0.0.1:3000/api/health
```

## Production Build System

The custom frontend build script performs the following operations:

1. Loads environment variables.
2. Validates Supabase configuration.
3. Verifies required source directories.
4. Removes the previous generated build.
5. Creates a new dist directory.
6. Copies HTML, CSS, JavaScript, and image assets.
7. Generates the Supabase client using environment variables.
8. Produces the deployable frontend application.

To manually generate the build from the repository root:

```bash
node frontend/build.cjs
```

Generated output:

```text
frontend/dist/
```

Source changes require rebuilding the frontend before they become
visible in the generated application.

The build process does not copy local environment files into dist.

## Vercel Deployment Configuration

| Setting | Value |
|---------|-------|
| Production Branch | main |
| Root Directory | frontend |
| Framework Preset | Other |
| Build Command | node build.cjs |
| Output Directory | dist |
| Install Command | Empty |

### Vercel Environment Variables

```text
SUPABASE_URL
SUPABASE_PUBLISHABLE_KEY
```

Vercel supplies these variables during the production build.

The root website URL redirects to:

```text
/html/login.html
```

### Supabase Authentication URLs

Production Site URL:

```text
https://the-green-escape.vercel.app
```

Production Redirect URL:

```text
https://the-green-escape.vercel.app/html/login.html
```

Local Development Redirect URL:

```text
http://127.0.0.1:3000/html/login.html
```

## Testing and Verification

The following production tests were completed during manual testing.

| Testing Category | Tests Passed |
|------------------|--------------|
| Frontend and Deployment | 6/6 |
| Authentication | 6/6 |
| Booking and Database | 7/7 |
| Security | 4/4 |
| Total | 23/23 |

### Additional Local Verification

- Express server startup
- HTTP and API response validation
- Frontend resource loading
- Supabase database connectivity
- Automated build generation
- Environment file exclusion
- Git repository synchronization
- Cross-account booking isolation
- Database-level reservation validation

## Current Limitations

- Online payment processing is not implemented.
- An administrative dashboard is not implemented.
- Customer booking history and cancellation interfaces are not implemented.
- Each cottage category represents one bookable accommodation.
- Local and production applications currently share a Supabase database.
- A reproducible database migration is not yet included.
- Production verification is based on manual integration testing.

This application is an internship portfolio project and is not
intended to process real commercial reservations or payments.

## Future Enhancements

- Online payment gateway integration
- Administrative dashboard
- Customer booking history
- Booking cancellation management
- Real-time availability calendar
- Automated booking confirmation emails
- Multiple accommodation inventory management
- Separate development and production databases
- Version-controlled database migrations
- Automated integration and end-to-end testing
- Continuous integration and deployment checks

## Developer

Ilamathi N.B.

Computer Science and Engineering

Developed as part of a Web Development Internship.

## Acknowledgements

- Supabase
- Vercel
- Node.js
- Express.js
- GitHub
