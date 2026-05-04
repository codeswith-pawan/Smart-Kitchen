# Smart Kitchen - Food Waste Management System

A modern web application for tracking and analyzing kitchen food waste with a clean, intuitive interface.

## 🎨 Features

- **Dashboard** - Overview of waste statistics and trends
- **Log Waste** - Easy-to-use form to record food waste entries
- **Analytics** - Detailed analysis of waste patterns by food type and meal
- **Records** - View, edit, and delete waste entries
- **Modern UI** - Professional design with gradient colors and smooth animations
- **Responsive Design** - Works on desktop and mobile devices

## 📋 System Architecture

### Backend
- **Framework**: Express.js
- **Database**: MongoDB
- **Port**: 3000

### Frontend
- **HTML5** with semantic markup
- **CSS3** with modern styling and animations
- **Vanilla JavaScript** with async/await for API calls

## 🚀 Setup & Installation

### Prerequisites
- Node.js and npm installed
- MongoDB running locally (mongodb://127.0.0.1:27017)

### 1. Install Dependencies
```bash
cd smart-kitchen
npm install
```

### 2. Start MongoDB
Make sure MongoDB is running on your machine:
```bash
# On Windows
mongod

# On Mac/Linux
brew services start mongodb-community
# or
sudo systemctl start mongod
```

### 3. Start the Server
```bash
node backend/server.js
```

The application will be available at: **http://localhost:3000**

## 🔐 Login Credentials

- **Username**: `admin`
- **Password**: `1234`

## 📁 Project Structure

```
smart-kitchen/
├── backend/
│   ├── server.js          # Express server with API routes
│   └── wasteModel.js      # MongoDB schema for waste entries
├── frontend/
│   ├── index.html         # Login page
│   ├── dashboard.html     # Main dashboard
│   ├── logwaste.html      # Waste logging form
│   ├── analytics.html     # Analytics and statistics
│   ├── records.html       # View and manage records
│   ├── script.js          # Frontend JavaScript logic
│   └── style.css          # Modern styling
└── package.json           # Project dependencies
```

## 🔌 API Endpoints

### POST `/addWaste`
Add a new waste entry
```json
{
  "date": "2024-03-07",
  "meal": "Lunch",
  "food": "Rice",
  "cooked": 2.5,
  "waste": 0.5
}
```

### GET `/getWaste`
Retrieve all waste entries

### GET `/getWaste/:id`
Get a specific waste entry by ID

### PUT `/updateWaste/:id`
Update a waste entry

### DELETE `/deleteWaste/:id`
Delete a waste entry

## 📊 Database Schema

### Waste Model
```javascript
{
  date: String          // YYYY-MM-DD format
  meal: String          // Breakfast, Lunch, Dinner, Snack
  food: String          // Food item name
  cooked: Number        // Quantity cooked in kg
  waste: Number         // Waste quantity in kg
}
```

## 🎯 Usage

1. **Login** - Use admin credentials to access the application
2. **Dashboard** - View comprehensive waste statistics
3. **Log Waste** - Add new waste entries with date, meal type, and quantities
4. **Analytics** - Analyze waste patterns by food type and meal
5. **Records** - Manage all entries (view, edit, delete)
6. **Logout** - Click logout to return to login page

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Package Manager**: npm

## 📝 Notes

- All dates are stored in YYYY-MM-DD format
- Waste quantities are displayed in kilograms
- The system calculates waste percentage automatically
- Local storage used for session management
- Responsive alerts notify users of successful/failed operations

## 🐛 Troubleshooting

### Cannot connect to MongoDB
- Ensure MongoDB service is running
- Check connection string in server.js: `mongodb://127.0.0.1:27017/smartKitchen`

### API requests failing
- Verify backend server is running on port 3000
- Check browser console for error messages
- Ensure CORS is properly configured

### Page not loading
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh the page (Ctrl+F5)
- Check browser console for JavaScript errors

## 📧 Support

For issues or questions, check the console logs and error messages for debugging information.

---

**Version**: 1.0.0  
**Last Updated**: 2026-03-07
