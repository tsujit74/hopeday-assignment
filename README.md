# HopeDay Full-Stack Assignment

## 📌 Overview

This project is a **full-stack web application** built with:

- **Frontend**: React + TypeScript + Tailwind CSS  
- **Backend**: Express.js + TypeScript  
- **Database**: MongoDB (Mongoose ORM)

It demonstrates how to design and implement **dependent collections**, **nested schemas**, and **dynamic fields** while providing a clean UI for data entry and display.

---

## ✨ Key Features

- **Destinations Module**
  - Dynamic schema to support additional fields
  - CRUD APIs for destinations

- **Hotels Module**
  - Hotel schema references `Destination`
  - Nested data: room types, photos, nearby attractions
  - Full CRUD APIs with validation

- **Frontend**
  - Destination dropdown → filter hotels
  - Scrollable modal forms (hotel entry has many fields)
  - Tailwind CSS for styling
  - Error handling and validations (rating, stars, address, etc.)

- **Bonus**
  - Schema design ready for multi-language support (EN / AR)

---

## 🚀 Getting Started

### Prerequisites

- Node.js v16+  
- npm (or yarn)  
- MongoDB (local or Atlas)

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env   # configure MONGO_URI and PORT
npm run dev            # start dev server
```

(Optional) Seed sample data:

```bash
npm run seed
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

> By default, the frontend expects backend APIs at `http://localhost:5000/api`.

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/api/destinations` | Get all destinations |
| POST   | `/api/destinations` | Create a new destination |
| GET    | `/api/hotels/destination/:destinationId` | Get hotels for a destination |
| POST   | `/api/hotels` | Create a new hotel |
| PUT    | `/api/hotels/:id` | Update a hotel |
| DELETE | `/api/hotels/:id` | Delete a hotel |

---

## 📂 Project Structure

```
project-root/
├── backend/
│   ├── src/
│   │   ├── config/        # DB connection
│   │   ├── models/        # Mongoose models
│   │   ├── controllers/   # Business logic
│   │   ├── routes/        # API routes
│   │   ├── seed.ts        # Seed script
│   │   └── server.ts      # Entry point
│
├── frontend/
│   ├── src/
│   │   ├── api/           # Axios services
│   │   ├── components/    # UI components & forms
│   │   ├── pages/         # Pages (Home etc.)
│   │   ├── types/         # TypeScript types
│   │   └── App.tsx
```

---

## 🖥️ Usage

1. Open the frontend in browser.  
2. Create a new **Destination**.  
3. Select the destination from dropdown.  
4. Add **Hotels** with nested details (rooms, attractions, photos).  
5. View, edit, or delete hotels as needed.  
6. Nested data (rooms, photos, etc.) displays correctly.

---

## 🔮 Improvements (Future Work)

- UI toggle for English ↔ Arabic content  
- Enhanced form validation (e.g. URL checks, numeric limits)  
- Mobile-first responsive design  

---

## 👤 Author

**Sujit Thakur**  
📧 [tsujeet440@gmail.com](mailto:tsujeet440@gmail.com)  
🔗 [Portfolio](https://sujit-porttfolio.vercel.app/) • [GitHub](https://github.com/tsujit74)  

---

## 📜 License

This project is licensed under the MIT License.
