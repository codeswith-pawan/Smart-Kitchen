# Smart Kitchen - Quick Start Guide

## 🚀 Step-by-Step Setup

### Step 1: Start MongoDB
Open **Terminal 1** and run:
```bash
mongod
```

Wait for the message: `"Waiting for connections on port 27017"`

### Step 2: Start the Backend Server
Open **Terminal 2** and run:
```bash
cd c:\Users\DELL\OneDrive\Desktop\smart-kitchen
node backend/server.js
```

You should see:
```
MongoDB connected
Server running on http://localhost:3000
Frontend available at http://localhost:3000
```

### Step 3: Open the Application
Open your browser and go to:
```
http://localhost:3000
```

Login with:
- **Username**: `admin`
- **Password**: `1234`

---

## 🔧 If "Failed to Save Waste Entry" Error Appears

### **Test the Connection:**
1. Go to: `http://localhost:3000/test.html`
2. Click **"Run Diagnostic Tests"**
3. Check which tests pass/fail

### **Common Issues:**

#### ❌ "Cannot connect to server"
```
✓ Make sure Terminal 2 is running: node backend/server.js
✓ Check if port 3000 is available
✓ Try: netstat -ano | findstr :3000
```

#### ❌ "MongoDB may not be running"
```
✓ Make sure Terminal 1 shows: Waiting for connections on port 27017
✓ Restart MongoDB
✓ Or start MongoDB as service: net start MongoDB
```

#### ❌ Saves work but records don't show
```
✓ Hard refresh browser: Ctrl+Shift+Delete
✓ Check Console: F12 > Console tab
✓ Look for blue error messages
```

---

## 📁 Project Structure
```
smart-kitchen/
├── backend/
│   ├── server.js          ← Run this with node
│   └── wasteModel.js
├── frontend/
│   ├── index.html         ← Login page
│   ├── dashboard.html     ← Main dashboard
│   ├── logwaste.html      ← Add entries here
│   ├── test.html          ← Diagnostic tool
│   ├── script.js          ← API calls
│   └── style.css
└── package.json
```

---

## 🐛 Debugging Steps

1. **Check both terminals are running:**
   - Terminal 1: `mongod` (MongoDB)
   - Terminal 2: `node backend/server.js` (Server)

2. **Open Browser Console (F12):**
   - Go to **Console** tab
   - Look for error messages in red
   - Note the exact error message

3. **Run Diagnostic Tool:**
   - Visit: `http://localhost:3000/test.html`
   - Screenshot the results

4. **Check Server Logs:**
   - Look at Terminal 2 output
   - Check for "MongoDB connected" message

---

## ✅ Things That Must Work

- [ ] MongoDB running (Terminal 1 shows "Waiting for connections")
- [ ] Backend server running (Terminal 2 shows "Server running on port 3000")
- [ ] Can login with admin/1234
- [ ] Can view Dashboard
- [ ] Can add waste entry in Log Waste
- [ ] Entry appears in Log Waste table
- [ ] Entry appears in Records page
- [ ] Can export to CSV

---

## 📞 Common Commands

| What | Command |
|------|---------|
| Start MongoDB | `mongod` |
| Start Server | `node backend/server.js` |
| Kill server | `Ctrl+C` in terminal |
| Check port 3000 | `netstat -ano \| findstr :3000` |
| Test connection | Open `http://localhost:3000/test.html` |

---

**If issue persists after following these steps, screenshot the test.html results and error messages from Console (F12).**
