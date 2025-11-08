# **App Name**: Clarofiy

## Core Features:

- User Authentication and Roles: Implement Firebase Authentication (Google, Email, OTP) and role-based access control for users, owners, service providers, and admins. This feature will direct users to role-specific dashboards.
- Listing Management: Enable hostel/PG owners and mess/water service providers to create, edit, and track listings. Listings include photos, descriptions, amenities, pricing, gender preference, and geolocation, all stored in Firestore. Implement auto-expiry reminders for unverified or outdated listings.
- Admin Verification Tool: Develop an admin dashboard for verifying listings with a one-click approve/reject workflow. Include an audit trail of verification activity, automatic duplicate detection, and reports on listing health. The system automatically prompts a listing reverification after 60 days.
- AI-Driven Search & Discovery: Enable users to search listings by city, area, or hostel name, with filters for price, gender, amenities, and distance. Incorporate Google Maps API for location preview. Implement a tool using AI to personalize the recommendations for each user based on past interactions with listings.
- Listing Details Page with Reviews: Design a detailed listing page featuring an image carousel, key features, amenities, a map, and a price breakdown. Link mess/water services to the area. Implement ratings and reviews restricted to verified residents with admin moderation tools.
- Owner and Service Provider Dashboards: Provide dashboards for owners to track views, leads, average rating, and verification status, with an "Add New Listing" wizard, easy photo uploads, and automated refresh reminders. Service providers can manage profiles with menus, pricing, and tie-ups with nearby hostels. Analytics and Reporting.
- Notifications and Updates: Use Firebase Cloud Messaging for alerts on verification updates, new inquiries, or listing expiry. Set up an email template system for verification confirmations.

## Style Guidelines:

- Primary color: Light blue (#ADD8E6), evoking a sense of calm and trust, suitable for a platform dealing with accommodation and essential services.
- Background color: Very light blue (#F0F8FF), nearly white, for a clean and airy feel that does not distract from the listings.
- Accent color: Soft green (#90EE90) to highlight 'Verified' elements, symbolizing reliability and safety.
- Body and headline font: 'PT Sans' (sans-serif) for a modern, clean, and readable design suitable for all user interfaces and informational content.
- Use simple, modern icons from a set like Material UI to represent amenities, services, and verification status.
- Employ a mobile-first, responsive grid layout with cards for listings. Ensure easy navigation with bottom-sheet modals for quick filter selections.
- Incorporate subtle animations, such as fading effects when loading listings or transitions when applying filters, to enhance user experience without being distracting.