# Social Media Platform (CodeAlpha Task 2)

A full-stack social media app: Node.js/Express + MongoDB REST API, with an Angular front-end.

## Features
- Register / login (JWT auth)
- Create, edit, delete posts
- Comments on posts
- Like / unlike posts
- Follow / unfollow users, view followers/following lists

## Tech Stack
- Backend: Node.js, Express, MongoDB (Mongoose), JWT
- Frontend: Angular (standalone components), Reactive Forms

## Getting Started

### Backend
```bash
cd src
npm install
# create a .env with:
#   PORT=4000
#   MONGODB_URI=mongodb://127.0.0.1:27017/socialmedia
#   JWT_SECRET=your-secret
npm run dev
```
API runs on http://localhost:4000/api

### Frontend
```bash
cd SocialMediaUi
npm install
ng serve
```
Open http://localhost:4200

## API Endpoints
- POST /api/users/register, POST /api/users/login
- GET/POST /api/posts, GET/PUT/DELETE /api/posts/:id
- POST /api/posts/:id/comment, GET /api/posts/:id/comments
- POST /api/posts/:id/like, POST /api/users/:id/follow
