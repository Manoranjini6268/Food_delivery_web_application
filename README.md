# FoodExpress - Full-Stack Food Delivery Application

A comprehensive MERN stack food delivery web application with real-time order tracking, user authentication, restaurant management, and modern UI.

## 🚀 Features

### User Features
- **Authentication**: User registration and login with JWT tokens
- **Browse Restaurants**: Search and filter restaurants by cuisine, rating, and delivery time
- **View Menus**: Browse restaurant menus with categories and dietary filters
- **Shopping Cart**: Add items to cart with quantity selection
- **Checkout**: Complete order with address selection and payment method
- **Order Tracking**: Real-time order status updates using Socket.io
- **Order History**: View past orders and reorder functionality
- **Profile Management**: Update personal information and manage delivery addresses

### Restaurant Features (Admin)
- **Restaurant Dashboard**: View analytics including total orders, revenue, and popular items
- **Menu Management**: Add, edit, and delete menu items with categories
- **Order Management**: View and update order status in real-time
- **Sales Analytics**: Track orders by status and identify popular items
- **Real-time Notifications**: Receive instant notifications for new orders

### Technical Features
- **JWT Authentication**: Secure token-based authentication
- **Real-time Updates**: Socket.io for live order status updates
- **Responsive Design**: Mobile-friendly UI with TailwindCSS
- **RESTful API**: Well-structured backend API with Express.js
- **MongoDB Database**: NoSQL database for flexible data storage
- **Role-based Access**: Separate interfaces for users and restaurant owners

## 🛠️ Tech Stack

### Frontend
- **React 18**: Modern React with hooks
- **React Router v6**: Client-side routing
- **TailwindCSS**: Utility-first CSS framework
- **Axios**: HTTP client for API requests
- **Socket.io Client**: Real-time communication
- **React Hot Toast**: Beautiful notifications
- **Lucide React**: Modern icon library

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: JSON Web Tokens for authentication
- **bcryptjs**: Password hashing
- **Socket.io**: Real-time bidirectional communication
- **CORS**: Cross-origin resource sharing

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **MongoDB** (v4.4 or higher)
- **npm** or **yarn**

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd expr-10
```

### 2. Backend Setup

```bash
# Install backend dependencies
npm install

# Create .env file in root directory
cp .env.example .env
```

Edit the `.env` file with your configuration:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/food-delivery
JWT_SECRET=your_secure_jwt_secret_key_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

### 3. Frontend Setup

```bash
# Navigate to client directory
cd client

# Install frontend dependencies
npm install
```

### 4. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# On Windows (if MongoDB is installed as a service)
net start MongoDB

# On macOS/Linux
mongod
```

### 5. Run the Application

#### Option 1: Run Backend and Frontend Separately

**Terminal 1 - Backend:**
```bash
# From root directory
npm run server
```

**Terminal 2 - Frontend:**
```bash
# From root directory
cd client
npm start
```

#### Option 2: Run Both Concurrently

```bash
# From root directory
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 📱 Usage Guide

### For Customers

1. **Register/Login**
   - Create an account as a "Customer"
   - Login with your credentials

2. **Browse Restaurants**
   - View all available restaurants
   - Filter by cuisine type
   - Sort by rating or delivery time

3. **Order Food**
   - Click on a restaurant to view menu
   - Add items to cart
   - Proceed to checkout
   - Enter delivery address
   - Select payment method
   - Place order

4. **Track Order**
   - View order status in real-time
   - Receive notifications for status updates
   - View order history

### For Restaurant Owners

1. **Register/Login**
   - Create an account as a "Restaurant Owner"
   - Login with your credentials

2. **Setup Restaurant**
   - Create your restaurant profile
   - Add restaurant details (name, cuisine, hours, etc.)

3. **Manage Menu**
   - Add menu items with details
   - Set prices and categories
   - Mark items as available/unavailable
   - Update or delete items

4. **Manage Orders**
   - View incoming orders in real-time
   - Update order status (Confirmed → Preparing → Ready → Out for Delivery → Delivered)
   - View order details and customer information

5. **View Analytics**
   - Track total orders and revenue
   - View orders by status
   - Identify popular menu items

## 🗂️ Project Structure

```
expr-10/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database configuration
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   ├── restaurantController.js
│   │   ├── menuController.js
│   │   └── orderController.js
│   ├── middleware/
│   │   ├── auth.js               # JWT authentication middleware
│   │   └── error.js              # Error handling middleware
│   ├── models/
│   │   ├── User.js               # User schema
│   │   ├── Restaurant.js         # Restaurant schema
│   │   ├── MenuItem.js           # Menu item schema
│   │   └── Order.js              # Order schema
│   ├── routes/
│   │   ├── auth.js               # Auth routes
│   │   ├── restaurants.js        # Restaurant routes
│   │   ├── menu.js               # Menu routes
│   │   └── orders.js             # Order routes
│   └── server.js                 # Express server & Socket.io setup
├── client/
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── PrivateRoute.js
│   │   │   └── RestaurantCard.js
│   │   ├── context/
│   │   │   ├── AuthContext.js    # Authentication context
│   │   │   ├── CartContext.js    # Shopping cart context
│   │   │   └── SocketContext.js  # Socket.io context
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Restaurants.js
│   │   │   ├── RestaurantDetail.js
│   │   │   ├── Cart.js
│   │   │   ├── Checkout.js
│   │   │   ├── Orders.js
│   │   │   ├── OrderDetail.js
│   │   │   ├── Profile.js
│   │   │   └── restaurant/
│   │   │       ├── Dashboard.js
│   │   │       ├── MenuManagement.js
│   │   │       └── RestaurantOrders.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Restaurants
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/:id` - Get single restaurant
- `POST /api/restaurants` - Create restaurant (Restaurant role)
- `PUT /api/restaurants/:id` - Update restaurant (Restaurant owner)
- `DELETE /api/restaurants/:id` - Delete restaurant (Restaurant owner)
- `GET /api/restaurants/owner/me` - Get restaurant by owner

### Menu
- `GET /api/menu/restaurants/:restaurantId/menu` - Get menu items
- `GET /api/menu/:id` - Get single menu item
- `POST /api/menu` - Create menu item (Restaurant role)
- `PUT /api/menu/:id` - Update menu item (Restaurant owner)
- `DELETE /api/menu/:id` - Delete menu item (Restaurant owner)
- `GET /api/menu/my-items` - Get restaurant's menu items

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/my-orders` - Get user's orders
- `GET /api/orders/:id` - Get single order
- `GET /api/orders/restaurant/orders` - Get restaurant orders
- `GET /api/orders/restaurant/analytics` - Get restaurant analytics
- `PUT /api/orders/:id/status` - Update order status (Restaurant)
- `PUT /api/orders/:id/cancel` - Cancel order (User)

## 🔐 Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/food-delivery
JWT_SECRET=your_secure_random_string_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

## 🎨 UI Features

- **Modern Design**: Clean and intuitive interface
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Real-time Updates**: Live order status without page refresh
- **Toast Notifications**: User-friendly feedback messages
- **Loading States**: Smooth loading indicators
- **Error Handling**: Graceful error messages

## 🚦 Order Status Flow

1. **Pending** - Order placed by customer
2. **Confirmed** - Restaurant confirms the order
3. **Preparing** - Food is being prepared
4. **Ready** - Order is ready for pickup
5. **Out for Delivery** - Order is on the way
6. **Delivered** - Order successfully delivered

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Protected routes with middleware
- Role-based access control
- Input validation
- CORS configuration

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
mongosh

# If not running, start MongoDB service
net start MongoDB  # Windows
brew services start mongodb-community  # macOS
sudo systemctl start mongod  # Linux
```

### Port Already in Use
```bash
# Kill process on port 5000 (Backend)
npx kill-port 5000

# Kill process on port 3000 (Frontend)
npx kill-port 3000
```

### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Do the same for client
cd client
rm -rf node_modules package-lock.json
npm install
```

## 📝 Future Enhancements

- Payment gateway integration (Stripe/PayPal)
- Rating and review system
- Push notifications
- Email notifications
- Advanced search with filters
- Coupon and discount system
- Delivery tracking on map
- Multi-language support
- Dark mode
- Admin panel for platform management

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Created with ❤️ using MERN Stack

## 🙏 Acknowledgments

- React documentation
- Express.js documentation
- MongoDB documentation
- TailwindCSS documentation
- Socket.io documentation

---

**Note**: This is a development version. For production deployment, make sure to:
- Use environment-specific configurations
- Enable HTTPS
- Implement proper error logging
- Add rate limiting
- Use production-ready database
- Implement proper security headers
- Add monitoring and analytics
