# 📝 Online Exam System

Online testing platform with an Express + MongoDB backend and a React client: subjects, timed tests, results and an admin endpoint for adding questions.

🔗 **Live demo:** [online-exam-system-mu-bay.vercel.app](https://online-exam-system-mu-bay.vercel.app)  
⚙️ **API:** [online-exam-api-39ai.onrender.com](https://online-exam-api-39ai.onrender.com) _(free Render instance — the first request may take ~50 s to wake up)_


![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) ![React Router](https://img.shields.io/badge/React_Router-CA4245?style=flat-square&logo=reactrouter&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)

## ✨ Features

- Subjects (English, IT) with questions stored in MongoDB
- Automatic seeding of starter questions
- Test page, result page and subject selection in React
- Admin endpoint to add new questions
- Axios client talking to the Express API

## 🚀 Getting Started

```bash
git clone https://github.com/DevShohruhmirzo/online-exam-system.git
cd online-exam-system
# backend (requires local MongoDB on 27017)
npm install
node server.js        # http://localhost:5000

# client
cd client
npm install
npm run dev
```

## 📁 Project Structure

```
server.js   # Express API + Mongoose models
client/     # React (Vite) app: Login, Subjects, Test, Result, Admin
```

## 👤 Author

**Shohruhmirzo Nomonjonov** — [GitHub](https://github.com/DevShohruhmirzo) · [Telegram](https://t.me/Shohruhmirzo03)
