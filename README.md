# 🏏 Hand Cricket – Multiplayer Online

A real-time multiplayer **Hand Cricket** game (just like the classic school-time game!) built using **React**, **Node.js**, **Express**, **Socket.IO**, and **Tailwind CSS**.

Play with friends online: create a room, bat or bowl first, chase targets, and experience the thrill when numbers match → **OUT!**

---

## 🚀 Features

- 🔥 Real-time 2-player gameplay
- 🏠 Create or join rooms via a 5-letter code
- 🏏 Choose **Bat First** or **Bowl First**
- 🔁 Two-innings format with target chasing
- ⚡ Instant score updates + role switching on OUT
- 🎨 Modern UI (glassmorphism + gradients)
- 📱 Fully responsive (mobile-friendly)

---

## 🧰 Tech Stack

**Frontend:** React + Vite + Tailwind CSS
**Backend:** Node.js + Express + Socket.IO
**Real-time:** Socket.IO websockets

---

## 🎮 How to Play

1. Player 1 clicks **Create Room** → receives a room code
2. Shares the code with Player 2
3. Player 2 joins using the code
4. Player 1 selects **Bat First** or **Bowl First**
5. Both players secretly choose a number (1–6)
6. If numbers match → **OUT**
7. If numbers differ → runs added to batsman
8. After first innings → target is set
9. Second innings → chase begins
10. Higher score wins!

---

## ⚙️ Quick Start

### 1. Start the Server

```bash
cd server
npm install
node server.js
```

Runs on: **[http://localhost:3001](http://localhost:3001)**

---

### 2. Start the Frontend

```bash
cd cricket-game
npm install
npm run dev
```

Open → **[http://localhost:5173](http://localhost:5173)**
Try playing in **two browser tabs** for testing.

---

## 📁 Project Structure

```
cricket-game/     → React + Tailwind frontend
server/     → Node.js + Socket.IO backend
```

---

## 🌐 Deployment

**Frontend:** Vercel / Netlify
**Backend:** Render / Railway / Fly.io

Update socket URL in `client/src/App.jsx`:

```js
const socket = io("https://your-backend-url.com");
```

---

## 🖼️ Screenshots

_(Coming soon – lobby, room join, gameplay, winner screen)_

---

## 🔮 Future Enhancements

- Player usernames
- Sound effects (Six!, Out!)
- Match history
- Random matchmaking
- Mobile app version (React Native)

---

## ❤️ Made for Cricket Fans

If you like this project, **⭐ star the repo**!
Contributions & PRs are welcome.

Let’s relive childhood memories – one hand cricket match at a time! 🏏
