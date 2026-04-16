A stunning, modern event management web application built with **Flask**, **HTML5**, **CSS3**, and **JavaScript**. Features a beautiful Cool Grey + Ice Blue color scheme with smooth animations and premium UX.

![EventHub](https://img.shields.io/badge/EventHub-Premium-60A5FA?style=for-the-badge)
![Flask](https://img.shields.io/badge/Flask-3.0-000000?style=for-the-badge&logo=flask)
![License](https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge)

## ✨ Features

### 🎨 Premium Design
- **Cool Grey + Ice Blue Theme**: Professional color scheme (#111827, #1F2937, #374151, #60A5FA)
- **Smooth Animations**: Fade-ins, slide-ins, hover effects, and parallax scrolling
- **Glassmorphism Effects**: Modern frosted glass UI elements
- **Responsive Design**: Perfect on desktop, tablet, and mobile devices

### 🚀 Core Functionality
- 📅 **Event Browsing**: Beautiful card-based event listings with high-quality images
- 🔍 **Search & Filter**: Real-time search, category filtering, and sorting
- 🎫 **Event Registration**: Streamlined registration with instant confirmation
- 💰 **Dynamic Pricing**: Automatic price calculation based on ticket quantity
- 📊 **Admin Dashboard**: Complete event and registration management
- 📈 **Analytics**: Real-time statistics and revenue tracking

### 🎯 Interactive Elements
- **Animated Statistics**: Counter animations on scroll
- **Confetti Celebrations**: Success animations on registration
- **Hover Effects**: Smooth card elevations and icon animations
- **Scroll-to-Top Button**: Easy navigation with animated button
- **Loading States**: Professional loading spinners
- **Capacity Indicators**: Visual progress bars for event availability

### 🎭 Enhanced UX
- **Sticky Navigation**: Always accessible menu
- **Lazy Loading Images**: Optimized performance
- **Form Validation**: Real-time input validation
- **Success Messages**: Beautiful confirmation screens
- **Ripple Effects**: Material Design-inspired button clicks
- **Category Badges**: Visual event categorization

## 📁 Project Structure

```
├── app.py                      # Flask backend application
├── requirements.txt            # Python dependencies
├── README.md                  # Documentation
├── templates/                 # Jinja2 HTML templates
│   ├── base.html             # Base layout with navigation & footer
│   ├── index.html            # Homepage with hero & features
│   ├── events.html           # Event listing with filters
│   ├── register.html         # Registration form
│   └── admin.html            # Admin dashboard
└── static/                    # Static assets
    ├── css/
    │   └── style.css         # Complete styling with animations
    ├── js/
    │   └── script.js         # Interactive functionality
    └── images/               # Event images (auto-populated)
```

## 🎨 Color Palette

```css
--bg-dark:      #111827  
--bg-card:      #1F2937  
--bg-primary:   #374151 
--accent-blue:  #60A5FA  
--text-light:   #F9FAFB  
--text-gray:    #9CA3AF  
```

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- pip (Python package manager)

### Installation

1. **Clone or download the project**

2. **Create a virtual environment**:
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment**:
   - **Windows**:
     ```bash
     venv\Scripts\activate
     ```
   - **macOS/Linux**:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

5. **Run the application**:
   ```bash
   python app.py
   ```

6. **Open your browser**:
   ```
   http://localhost:5000
   ```

## 📖 Usage Guide

### For Event Attendees

1. **Browse Events**
   - Visit the Events page
   - Use the search bar to find specific events
   - Filter by category (Technology, Music, Food & Drink, etc.)
   - Sort by date, price, or availability

2. **Register for Events**
   - Click on any event card
   - Fill out the registration form
   - Select number of tickets (price updates automatically)
   - Submit and get instant confirmation with confetti! 🎉

### For Event Organizers

1. **Access Admin Dashboard**
   - Navigate to `/admin`
   - View all events and registrations

2. **Create New Events**
   - Click "Create New Event"
   - Fill in event details (title, date, time, location, price, etc.)
   - Add category and image URL
   - Submit to publish

3. **Manage Events**
   - View all events in a table format
   - Delete events as needed
   - Track registrations per event

4. **Analytics**
   - View total events, registrations, and revenue
   - Monitor available capacity across all events

## 🎯 API Endpoints

### Events

```bash
GET    /api/events              # Get all events
GET    /api/events/<id>         # Get specific event
POST   /api/events              # Create new event
DELETE /api/events/<id>         # Delete event
```

### Registrations

```bash
POST   /api/register          
```

### Example: Create Event

```bash
curl -X POST http://localhost:5000/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "title": "AI Workshop 2026",
    "category": "Technology",
    "date": "2026-09-15",
    "time": "14:00",
    "location": "Tech Hub, Building A",
    "description": "Learn cutting-edge AI techniques",
    "capacity": 100,
    "price": 149,
    "image": "https://images.unsplash.com/photo-..."
  }'
```

### Example: Register for Event

```bash
curl -X POST http://localhost:5000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "event_id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1-555-123-4567",
    "tickets": 2
  }'
```

## 🎨 Customization

### Change Color Theme

Edit `/static/css/style.css`:

```css
:root {
    --bg-dark: #your-color;
    --accent-blue: #your-accent;
 
```

### Add New Event Categories

Update the category select in `/templates/admin.html` and `/templates/events.html`:

```html
<option value="YourCategory">Your Category</option>
```

### Modify Animations

Adjust animation durations and effects in `/static/css/style.css`:

```css
@keyframes yourAnimation {
}
```

## 🔧 Advanced Features

### Database Integration

Replace in-memory storage with a real database:

```python
pip install flask-sqlalchemy

from flask_sqlalchemy import SQLAlchemy

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///events.db'
db = SQLAlchemy(app)
```

### Email Notifications

Add email confirmation for registrations:

```python
pip install flask-mail
app.config['MAIL_SERVER'] = 'smtp.gmail.com'

```

### Payment Integration

Integrate Stripe for payments:

```python
pip install stripe

# Add payment processing
import stripe
stripe.api_key = "your_secret_key"
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## 🎭 Animation Features

- ✅ Fade-in on scroll
- ✅ Counter animations
- ✅ Hover transformations
- ✅ Loading spinners
- ✅ Button ripple effects
- ✅ Card elevation effects
- ✅ Parallax scrolling
- ✅ Confetti celebrations
- ✅ Smooth transitions

## 🔒 Security Considerations

For production deployment:

1. **Use environment variables** for secrets
2. **Enable CSRF protection**
3. **Implement user authentication**
4. **Add rate limiting**
5. **Use HTTPS**
6. **Sanitize user inputs**
7. **Add SQL injection protection** (use ORM)

```python
import os
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY')
```

## 📊 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Opera 76+

## 📝 License

This project is licensed under the MIT License.

## 🎉 Future Enhancements

- [ ] User authentication and profiles
- [ ] Email notifications
- [ ] Payment gateway integration
- [ ] QR code tickets
- [ ] Calendar integration (iCal export)
- [ ] Social media sharing
- [ ] Event reviews and ratings
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Real-time chat support
- [ ] Waitlist functionality
- [ ] Discount codes
- [ ] Recurring events

---

<div align="center">

[⬆ Back to Top](#-eventhub---premium-event-management-system)

</div>
