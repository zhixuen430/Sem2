1.INSTALL AND SETUP

Install Dependencies
npm install

Environment Variables
i. Create a .env file inside the backend folder

Add the following variables:

MONGODB_URI = "your_mongodb_connection_string"
JWT_SECRET = "your_jwt_secret"

Seed the Database
i. Run the following command in the terminal to insert the sample data
npm run seed

Start the server
npm start
i. The API server will run on http://localhost:3000


2.SAMPLE ACCOUNTS

The following accounts can be used for API testing

Role          |Email              |Password     |
--------------|-------------------|-------------|
Admin(admin)  |admin@example.com  |admin123     |
Aisha(user)   |aisha@example.com  |password123  |
Ben(user)     |ben@example.com    |password123  |

3.API ROUTES

User Routes

Method |Route           |Who Can Use It        |
-------|----------------|----------------------|
POST   |/user/register  |Public                |
POST   |/user/login     |Public                |
GET    |/user/me        |Logged-in Users Only  |

Venue Routes

Method |Route        |Who Can Use It |
-------|-------------|---------------|
GET    |/venues      |Public         |
GET    |/venues/:id  |Public         |
POST   |/venues      |Admin Only     |
PUT    |/venues/:id  |Admin Only     |
DELETE |/venues/:id  |Admin Only     |

Event Routes

Method |Route        |Who Can Use It |
-------|-------------|---------------|
GET    |/events      |Public         |
GET    |/events/:id  |Public         |
POST   |/events      |Admin Only     |
PUT    |/events/:id  |Admin Only     |
DELETE |/events/:id  |Admin Only     |

Booking Routes

Method |Route          |Who Can Use It                      |
-------|---------------|------------------------------------|
GET    |/bookings      |Logged-in Users, Admin can view all |
GET    |/bookings/:id  |Owner and Admin                     |
POST   |/bookings      |Logged-in Users                     |
PUT    |/bookings/:id  |Owner Only                          |
DELETE |/bookings/:id  |Owner and Admin                     |