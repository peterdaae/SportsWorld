# SportsWorld

Group exam project in DS3103 Web Development at Kristiania (autumn 2025), made by Peter Daae and
Yrjan Leandro Bastiansen.

SportsWorld is a small management app for a football club: browse and register athletes, edit
or delete them, and buy players with the club's budget. The frontend is React + TypeScript and
talks to a C# ASP.NET Core Web API with a SQLite database.

## Features

- Athlete list with search by name, filter by availability and gender, and sorting by price
- Register new athletes with an image upload
- Edit and delete athletes
- Finances page with the club's balance, number of purchases and money spent
- Buy athletes (only if the club can afford them) and request a loan

## Tech

**Frontend** (`sports-app`)
- React 19, TypeScript, Vite
- React Router, Context API for state
- Axios for API calls
- Tailwind CSS

**Backend** (`SportsApi`)
- C# / ASP.NET Core Web API (.NET 9)
- Entity Framework Core with SQLite
- REST endpoints for athletes, finances and image upload

## Running

Requires the .NET 9 SDK and Node.js.

**1. Start the API** (runs on `http://localhost:5218`)

```bash
cd SportsApi
dotnet run --launch-profile http
```

The SQLite database `SportsWorld.db` with sample athletes is included.

**2. Start the frontend** (in a second terminal)

```bash
cd sports-app
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/athlete` | All athletes |
| GET | `/api/athlete/{id}` | One athlete |
| POST | `/api/athlete` | Create an athlete |
| PUT | `/api/athlete/{id}` | Update an athlete |
| DELETE | `/api/athlete/{id}` | Delete an athlete |
| GET | `/api/finance` | Club finances |
| PUT | `/api/finance/{id}` | Update finances |
| POST | `/api/uploadImage` | Upload an athlete image |

## Images

The athletes use simple placeholder images with their initials, and the football logo is drawn
for this project. No real player photos are included.
