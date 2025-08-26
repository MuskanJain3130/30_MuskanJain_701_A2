# Shopping Cart Application with Admin Panel

A full-featured e-commerce shopping cart application built with Node.js, Express, MongoDB, and EJS templating. Features a comprehensive admin panel for managing categories, products, and users, along with a responsive user-facing store.

## Features

### User Site
- **Homepage** with hero section, featured categories, and products
- **Category browsing** with 2-level category system (parent/child)
- **Product catalog** with search, filtering, and sorting
- **Product details** with image gallery, variants, and specifications
- **Shopping cart** with add, update, remove functionality
- **User authentication** (registration/login)
- **Responsive design** with Bootstrap 5

### Admin Panel
- **Dashboard** with statistics and quick actions
- **Category management** with parent-child relationships
- **Product management** with images, variants, and inventory
- **User management** and monitoring
- **File upload** support for product and category images
- **SEO-friendly** URLs with slug generation

### Technical Features
- **MongoDB** with Mongoose ODM
- **Session-based authentication** with bcrypt password hashing
- **File uploads** with Multer
- **Input validation** with express-validator
- **Security** with Helmet, CORS, and rate limiting
- **RESTful API** endpoints for AJAX operations
- **Responsive UI** with Bootstrap 5 and FontAwesome icons

## Installation

1. **Clone the repository**
   ```bash
   cd "Problem 7"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Copy the `.env` file and update with your settings:
   ```
   PORT=3007
   MONGODB_URI=mongodb://localhost:27017/shopping_cart
   SESSION_SECRET=your-secret-key-here
   ADMIN_EMAIL=admin@shoppingcart.com
   ADMIN_PASSWORD=admin123
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

5. **Seed the database** (optional)
   ```bash
   npm run seed
   ```

6. **Start the application**
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

## Usage

### Accessing the Application

- **User Store**: http://localhost:3007
- **Admin Panel**: http://localhost:3007/admin/login

### Default Admin Credentials
- **Email**: admin@shoppingcart.com
- **Password**: admin123

### API Endpoints

#### User Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `POST /auth/admin/login` - Admin login
- `POST /auth/logout` - Logout

#### Categories
- `GET /categories` - List all categories
- `GET /categories/:slug` - View category products
- `GET /api/categories` - Get categories JSON

#### Products
- `GET /products` - List all products
- `GET /products/:slug` - View product details
- `GET /api/products` - Get products JSON

#### Shopping Cart
- `GET /cart` - View cart
- `POST /cart/add` - Add item to cart
- `POST /cart/update` - Update item quantity
- `POST /cart/remove` - Remove item from cart
- `DELETE /cart/clear` - Clear cart

#### Admin Panel
- `GET /admin` - Admin dashboard
- `GET /admin/categories` - Manage categories
- `POST /admin/categories` - Create category
- `GET /admin/products` - Manage products
- `POST /admin/products` - Create product

## Project Structure

```
Problem 7/
├── app.js                 # Main application file
├── package.json           # Dependencies and scripts
├── .env                   # Environment variables
├── models/                # Mongoose schemas
│   ├── Category.js        # Category model
│   ├── Product.js         # Product model
│   ├── User.js           # User model
│   ├── Admin.js          # Admin model
│   └── Cart.js           # Shopping cart model
├── routes/                # Express routes
│   ├── auth.js           # Authentication routes
│   ├── user.js           # User site routes
│   ├── admin.js          # Admin panel routes
│   ├── cart.js           # Shopping cart routes
│   └── api.js            # API endpoints
├── middleware/            # Custom middleware
│   └── auth.js           # Authentication middleware
├── views/                 # EJS templates
│   ├── layouts/          # Layout templates
│   ├── user/             # User site views
│   ├── admin/            # Admin panel views
│   ├── auth/             # Authentication views
│   └── cart/             # Shopping cart views
├── public/                # Static assets
│   ├── css/              # Stylesheets
│   ├── js/               # JavaScript files
│   └── images/           # Image assets
├── uploads/               # File upload directory
└── scripts/               # Utility scripts
    └── seedDatabase.js    # Database seeding script
```

## Database Models

### Category
- 2-level hierarchy (parent/child)
- Name, description, slug, image
- Active/inactive status
- Sort order

### Product
- Name, description, SKU, slug
- Pricing (regular, sale, discount)
- Images, variants, specifications
- Inventory tracking
- Category association
- SEO fields

### User
- Personal information
- Authentication (email/password)
- Addresses, preferences
- Wishlist, order history

### Admin
- Admin credentials and roles
- Permissions and access control
- Activity logging

### Cart
- Session or user-based
- Items with quantities
- Pricing calculations
- Tax and shipping

## Security Features

- **Password hashing** with bcrypt
- **Session management** with express-session
- **Input validation** and sanitization
- **Rate limiting** to prevent abuse
- **CORS protection**
- **Security headers** with Helmet
- **File upload restrictions**

## Responsive Design

- **Mobile-first** approach
- **Bootstrap 5** framework
- **Custom CSS** for enhanced styling
- **FontAwesome** icons
- **Smooth animations** and transitions

## Development

### Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run seed` - Seed database with sample data

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3007 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/shopping_cart |
| SESSION_SECRET | Session encryption key | Required |
| ADMIN_EMAIL | Default admin email | admin@shoppingcart.com |
| ADMIN_PASSWORD | Default admin password | admin123 |
| MAX_FILE_SIZE | Max upload file size | 5MB |
| BCRYPT_ROUNDS | Password hashing rounds | 12 |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is created for educational purposes as part of Full Stack Development coursework.

## Author

**Muskan Jain** - Student ID: 701
Assignment 2 - Problem 7
Full Stack Development Course

## Support

For issues or questions, please refer to the course materials or contact the instructor.
