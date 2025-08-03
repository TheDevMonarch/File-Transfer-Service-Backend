# 📤 File Transfer Service

A secure, login-free file transfer service built using Node.js, Express, and Nodemailer. Users can send up to 10 files from one email to another without storing anything on the server.

---

## 🌐 Features

- No user login required
- Email-based file transfer
- Temporary in-memory file storage (Multer + memoryStorage)
- Google Mail (Gmail) integration via Nodemailer
- Environment variable-based configuration

---

## 🛡️ Security Notes

- Files are not stored on backend database — they live temporarily in memory during transfer.
- The developer has **no access** to any user data or uploaded files.
- Emails are sent using a secure, authenticated Gmail SMTP connection.

---

## 📡  API Route

| Method | Endpoint                             | Description                      | 
|--------|--------------------------------------|----------------------------------|
| POST   | `/api/send`                 | send files via mail               |

---

## 📦 Folder Structure

```
file-transfer-service/
├── controllers/
│   └── emailController.js
├── routes/
│   └── emailRoutes.js
├── views/
│   └── index.ejs
├── node_modules/
├── config.env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

---

## 🔧 Environment Variables

Create a `config.env` file in the root directory and add the following:

```
MAIL_USER=your-email@gmail.com
MAIL_PASS=your-app-password
PORT=PORT_NO
```

---

## 📥 How to Get `MAIL_USER` and `MAIL_PASS`

To use Gmail securely with Nodemailer:

1. Go to [https://myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
2. Select your Google Account
3. Choose **"App Passwords"** (2-Step Verification must be enabled)
4. Select **"Mail"** as app and **"Other"** as device name
5. Generate a 16-character password
6. Use your full Gmail address as `MAIL_USER`
7. Use the generated app password as `MAIL_PASS`

---

## 🚀 Running the Project

### 1. Install dependencies:
```bash
npm install
```

### 2. Start the server:
```bash
node server.js
```

### 3. Visit:
```
http://localhost:PORT/
```

---


## 📃 License

MIT License
