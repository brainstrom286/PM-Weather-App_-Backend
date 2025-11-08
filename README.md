# 🌦️ PM Accelerator – Weather App (Backend Engineer Assessment)

This project was built as part of **PM Accelerator's Tech Assessment #2** for backend engineers.  
It demonstrates CRUD persistence, API integration, and data export capabilities using Node.js, Express, and MongoDB Atlas.

---

## 🚀 Features

### 🌍 Core Functionalities
- **Search weather** by any location (city, zip code, or coordinates)
- **Current & range weather data** from [Open-Meteo API](https://open-meteo.com/)
- **Validated date range** (supports up to 31 days)
- **Unit conversion** between metric and imperial systems

### 🧩 CRUD Operations
- `POST /api/records` → Create & save weather data for a location/date range
- `GET /api/records` → Read (list/filter) stored records
- `GET /api/records/:id` → Get specific record
- `PATCH /api/records/:id` → Update existing record (re-fetches weather if changed)
- `DELETE /api/records/:id` → Delete record

### 🌐 Extra API Integrations (Stand-Out Section)
- `GET /api/integrations/youtube?q=Delhi` → YouTube videos about the location *(requires API key)*
- `GET /api/integrations/maps?q=Delhi` → Google Maps & OpenStreetMap links
- `GET /api/integrations/wiki?q=Delhi` → Wikipedia summary & thumbnail

### 🧾 Data Export
- `GET /api/export/records` → Exports all stored records in **Markdown format**  
  (Readable, lightweight report format ready for GitHub or documentation)

---

## 🧠 Tech Stack

| Layer | Technology |
|-------|-------------|
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (Mongoose ORM) |
| APIs | Open-Meteo, YouTube Data API, Wikipedia, Google Maps |
| Export | Markdown text generator |
| Validation | Zod, Day.js |
| Logging | Morgan |
| Environment | dotenv |

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository
```bash
git clone https://github.com/<your-username>/pm-accelerator-weather-app.git
cd pm-accelerator-weather-app
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Environment Variables
Create a .env file:
```bash
PORT=4000
MONGODB_URI=your-mongodb-uri-here
YOUTUBE_API_KEY=your-youtube-api-key-here (optional)
```

### 4️⃣ Run Server
```bash
npm run dev
```

Server runs at:
👉 http://localhost:4000

### Company Info:
### PM Accelerator

The Product Manager Accelerator Program is designed to support PM professionals through every stage of their careers. From students looking for entry-level jobs to Directors looking to take on a leadership role, our program has helped over hundreds of students fulfill their career aspirations.

Our Product Manager Accelerator community are ambitious and committed. Through our program they have learnt, honed and developed new PM and leadership skills, giving them a strong foundation for their future endeavors.

Here are the examples of services we offer. Check out our website (link under my profile) to learn more about our services.

🚀 PMA Pro
End-to-end product manager job hunting program that helps you master FAANG-level Product Management skills, conduct unlimited mock interviews, and gain job referrals through our largest alumni network. 25% of our offers came from tier 1 companies and get paid as high as $800K/year.

🚀 AI PM Bootcamp
Gain hands-on AI Product Management skills by building a real-life AI product with a team of AI Engineers, data scientists, and designers. We will also help you launch your product with real user engagement using our 100,000+ PM community and social media channels.

🚀 PMA Power Skills
Designed for existing product managers to sharpen their product management skills, leadership skills, and executive presentation skills

🚀 PMA Leader
We help you accelerate your product management career, get promoted to Director and product executive levels, and win in the board room.

🚀 1:1 Resume Review
We help you rewrite your killer product manager resume to stand out from the crowd, with an interview guarantee.  Get started by using our FREE killer PM resume template used by over 14,000 product managers. https://www.drnancyli.com/pmresume

🚀 We also published over 500+ free training and courses. Please go to my YouTube channel https://www.youtube.com/c/drnancyli and Instagram @drnancyli to start learning for free today.

Website
https://www.pmaccelerator.io/
Phone
+19548891063Phone number is +19548891063
Industry
E-Learning Providers
Company size
2-10 employees
140 associated members LinkedIn members who’ve listed Product Manager Accelerator as their current workplace on their profile.
Headquarters
Boston, MA
Founded
2020
Specialties
Product Management, Product Manager, Product Management Training, Product Management Certification, Product Lead, Product Executive, Associate Product Manager, product management coaching, product manager resume, Product Management Interview, VP of Product, Director of Product, Chief Product Officer, and AI Product Management

