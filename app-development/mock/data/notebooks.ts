"use client"

export type NotebookBlock = {
  id: string
  type: "markdown" | "code" | "image" | "diagram" | "video" | "embed"
  content: string
  language?: string // For code blocks
  order: number
}

export type NotebookComment = {
  id: string
  userId: string
  content: string
  blockId?: string // If comment is on a specific block
  createdAt: string
  updatedAt: string
}

export type Notebook = {
  id: string
  title: string
  slug: string
  description: string
  author: string // User ID
  collaborators: string[] // User IDs
  blocks: NotebookBlock[]
  comments: NotebookComment[]
  tags: string[]
  isPublic: boolean
  views: number
  likes: number
  forks: number
  createdAt: string
  updatedAt: string
}

export const mockNotebooks: Notebook[] = [
  {
    id: "nb1",
    title: "React Hooks Deep Dive",
    slug: "react-hooks-deep-dive",
    description: "A comprehensive guide to React hooks with practical examples and best practices",
    author: "u1", // Sarah Johnson
    collaborators: [],
    blocks: [
      {
        id: "b1",
        type: "markdown",
        content:
          "# React Hooks Deep Dive\n\nReact Hooks were introduced in React 16.8 as a way to use state and other React features without writing a class component. In this notebook, we'll explore the most commonly used hooks and some advanced patterns.\n\n## What we'll cover\n\n- useState\n- useEffect\n- useContext\n- useReducer\n- useMemo and useCallback\n- Custom hooks\n- Best practices and common pitfalls",
        order: 1,
      },
      {
        id: "b2",
        type: "markdown",
        content:
          "## useState\n\nThe `useState` hook allows you to add state to functional components. Let's look at a simple example:",
        order: 2,
      },
      {
        id: "b3",
        type: "code",
        content:
          "import React, { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div>\n      <p>You clicked {count} times</p>\n      <button onClick={() => setCount(count + 1)}>\n        Click me\n      </button>\n    </div>\n  );\n}\n\nexport default Counter;",
        language: "jsx",
        order: 3,
      },
      {
        id: "b4",
        type: "markdown",
        content: "### Using multiple state variables\n\nYou can call `useState` multiple times in a single component:",
        order: 4,
      },
      {
        id: "b5",
        type: "code",
        content:
          'import React, { useState } from \'react\';\n\nfunction UserForm() {\n  const [name, setName] = useState(\'\');\n  const [email, setEmail] = useState(\'\');\n  const [age, setAge] = useState(0);\n\n  const handleSubmit = (e) => {\n    e.preventDefault();\n    console.log({ name, email, age });\n  };\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input\n        type="text"\n        value={name}\n        onChange={(e) => setName(e.target.value)}\n        placeholder="Name"\n      />\n      <input\n        type="email"\n        value={email}\n        onChange={(e) => setEmail(e.target.value)}\n        placeholder="Email"\n      />\n      <input\n        type="number"\n        value={age}\n        onChange={(e) => setAge(parseInt(e.target.value))}\n        placeholder="Age"\n      />\n      <button type="submit">Submit</button>\n    </form>\n  );\n}\n\nexport default UserForm;',
        language: "jsx",
        order: 5,
      },
      {
        id: "b6",
        type: "markdown",
        content:
          "## useEffect\n\nThe `useEffect` hook lets you perform side effects in function components. It serves the same purpose as `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount` in React classes.",
        order: 6,
      },
      {
        id: "b7",
        type: "code",
        content:
          "import React, { useState, useEffect } from 'react';\n\nfunction WindowWidth() {\n  const [width, setWidth] = useState(window.innerWidth);\n\n  useEffect(() => {\n    const handleResize = () => setWidth(window.innerWidth);\n    window.addEventListener('resize', handleResize);\n    \n    // Cleanup function (equivalent to componentWillUnmount)\n    return () => {\n      window.removeEventListener('resize', handleResize);\n    };\n  }, []); // Empty dependency array means this effect runs once on mount\n\n  return <div>Window width: {width}px</div>;\n}\n\nexport default WindowWidth;",
        language: "jsx",
        order: 7,
      },
      {
        id: "b8",
        type: "markdown",
        content:
          "### Dependency array\n\nThe second argument to `useEffect` is the dependency array. It controls when the effect runs:\n\n- Omitting it: Effect runs after every render\n- Empty array `[]`: Effect runs only once (on mount)\n- With dependencies `[dep1, dep2]`: Effect runs when any dependency changes",
        order: 8,
      },
      {
        id: "b9",
        type: "code",
        content:
          "import React, { useState, useEffect } from 'react';\n\nfunction DataFetcher({ userId }) {\n  const [user, setUser] = useState(null);\n  const [loading, setLoading] = useState(true);\n  const [error, setError] = useState(null);\n\n  useEffect(() => {\n    setLoading(true);\n    fetch(`https://api.example.com/users/${userId}`)\n      .then(response => response.json())\n      .then(data => {\n        setUser(data);\n        setLoading(false);\n      })\n      .catch(err => {\n        setError(err.message);\n        setLoading(false);\n      });\n  }, [userId]); // Effect runs when userId changes\n\n  if (loading) return <div>Loading...</div>;\n  if (error) return <div>Error: {error}</div>;\n  if (!user) return null;\n\n  return (\n    <div>\n      <h1>{user.name}</h1>\n      <p>Email: {user.email}</p>\n    </div>\n  );\n}\n\nexport default DataFetcher;",
        language: "jsx",
        order: 9,
      },
      {
        id: "b10",
        type: "markdown",
        content:
          "## Custom Hooks\n\nOne of the most powerful features of hooks is the ability to extract component logic into reusable functions. Let's create a custom hook for the data fetching logic we just saw:",
        order: 10,
      },
      {
        id: "b11",
        type: "code",
        content:
          "import { useState, useEffect } from 'react';\n\nfunction useFetch(url) {\n  const [data, setData] = useState(null);\n  const [loading, setLoading] = useState(true);\n  const [error, setError] = useState(null);\n\n  useEffect(() => {\n    setLoading(true);\n    fetch(url)\n      .then(response => response.json())\n      .then(data => {\n        setData(data);\n        setLoading(false);\n      })\n      .catch(err => {\n        setError(err.message);\n        setLoading(false);\n      });\n  }, [url]);\n\n  return { data, loading, error };\n}\n\n// Usage\nfunction UserProfile({ userId }) {\n  const { data: user, loading, error } = useFetch(`https://api.example.com/users/${userId}`);\n\n  if (loading) return <div>Loading...</div>;\n  if (error) return <div>Error: {error}</div>;\n  if (!user) return null;\n\n  return (\n    <div>\n      <h1>{user.name}</h1>\n      <p>Email: {user.email}</p>\n    </div>\n  );\n}\n\nexport default UserProfile;",
        language: "jsx",
        order: 11,
      },
      {
        id: "b12",
        type: "markdown",
        content:
          "## Best Practices\n\n1. **Don't call hooks inside loops, conditions, or nested functions**\n2. **Always include all dependencies in the dependency array**\n3. **Use the functional update form for state that depends on previous state**\n4. **Extract complex logic into custom hooks**\n5. **Use `useCallback` for functions passed to child components**\n6. **Use `useMemo` for expensive calculations**\n\n## Conclusion\n\nReact Hooks provide a more direct API to React concepts you already know: props, state, context, lifecycle, and refs. They make it easier to reuse stateful logic between components and make your code more readable and maintainable. By understanding the core hooks and following best practices, you can build robust React applications with functional components.",
        order: 12,
      },
      {
        id: "b13",
        type: "diagram",
        content:
          "graph TD;\nA[Component] --> B[useState];\nA --> C[useEffect];\nA --> D[useContext];\nA --> E[Custom Hooks];\nE --> B;\nE --> C;\nE --> D;",
        order: 13,
      },
    ],
    comments: [
      {
        id: "c1",
        userId: "u4", // Alex Rodriguez
        content: "This is an excellent explanation of hooks! The custom hooks section was particularly helpful.",
        blockId: "b11",
        createdAt: "2023-05-10",
        updatedAt: "2023-05-10",
      },
      {
        id: "c2",
        userId: "u2", // David Chen
        content: "Great notebook! Could you add a section on useRef as well?",
        createdAt: "2023-05-12",
        updatedAt: "2023-05-12",
      },
    ],
    tags: ["React", "Hooks", "Frontend", "JavaScript"],
    isPublic: true,
    views: 1250,
    likes: 185,
    forks: 42,
    createdAt: "2023-05-05",
    updatedAt: "2023-05-15",
  },
  {
    id: "nb2",
    title: "Building a RESTful API with Node.js and Express",
    slug: "restful-api-nodejs-express",
    description: "A step-by-step guide to creating a production-ready RESTful API",
    author: "u2", // David Chen
    collaborators: ["u1"], // Sarah Johnson
    blocks: [
      {
        id: "b1",
        type: "markdown",
        content:
          "# Building a RESTful API with Node.js and Express\n\nIn this notebook, we'll walk through the process of building a robust, production-ready RESTful API using Node.js and Express. We'll cover everything from project setup to deployment, with a focus on best practices and common patterns.\n\n## What we'll build\n\nWe'll create an API for a simple blog application with the following features:\n\n- User authentication and authorization\n- CRUD operations for blog posts and comments\n- Error handling and validation\n- Testing and documentation\n- Deployment",
        order: 1,
      },
      {
        id: "b2",
        type: "markdown",
        content:
          "## Project Setup\n\nLet's start by setting up our project structure and installing the necessary dependencies:",
        order: 2,
      },
      {
        id: "b3",
        type: "code",
        content:
          "mkdir blog-api\ncd blog-api\nnpm init -y\nnpm install express mongoose dotenv bcryptjs jsonwebtoken joi cors helmet morgan\nnpm install --save-dev nodemon jest supertest",
        language: "bash",
        order: 3,
      },
      {
        id: "b4",
        type: "markdown",
        content:
          "Here's what each package does:\n\n- **express**: Web framework for Node.js\n- **mongoose**: MongoDB object modeling tool\n- **dotenv**: Load environment variables from .env file\n- **bcryptjs**: Password hashing library\n- **jsonwebtoken**: JWT implementation for authentication\n- **joi**: Object schema validation\n- **cors**: Enable CORS\n- **helmet**: Secure Express apps by setting various HTTP headers\n- **morgan**: HTTP request logger middleware\n- **nodemon**: Auto-restart server during development\n- **jest** and **supertest**: Testing libraries\n\nNow, let's create our project structure:",
        order: 4,
      },
      {
        id: "b5",
        type: "code",
        content:
          "blog-api/\n├── src/\n│   ├── config/\n│   ├── controllers/\n│   ├── middleware/\n│   ├── models/\n│   ├── routes/\n│   ├── services/\n│   ├── utils/\n│   └── app.js\n├── tests/\n├── .env\n├── .gitignore\n├── package.json\n└── README.md",
        language: "plaintext",
        order: 5,
      },
      {
        id: "b6",
        type: "markdown",
        content: "## Setting up the Server\n\nLet's create our main application file:",
        order: 6,
      },
      {
        id: "b7",
        type: "code",
        content:
          "// src/app.js\nconst express = require('express');\nconst mongoose = require('mongoose');\nconst cors = require('cors');\nconst helmet = require('helmet');\nconst morgan = require('morgan');\nrequire('dotenv').config();\n\n// Import routes\nconst authRoutes = require('./routes/auth.routes');\nconst postRoutes = require('./routes/post.routes');\nconst commentRoutes = require('./routes/comment.routes');\n\n// Import error handler\nconst { errorHandler } = require('./middleware/error.middleware');\n\nconst app = express();\n\n// Middleware\napp.use(express.json());\napp.use(express.urlencoded({ extended: true }));\napp.use(cors());\napp.use(helmet());\napp.use(morgan('dev'));\n\n// Routes\napp.use('/api/auth', authRoutes);\napp.use('/api/posts', postRoutes);\napp.use('/api/comments', commentRoutes);\n\n// Error handling middleware\napp.use(errorHandler);\n\n// Connect to MongoDB\nmongoose.connect(process.env.MONGODB_URI, {\n  useNewUrlParser: true,\n  useUnifiedTopology: true,\n  useCreateIndex: true,\n  useFindAndModify: false\n})\n  .then(() => console.log('Connected to MongoDB'))\n  .catch(err => console.error('MongoDB connection error:', err));\n\n// Start server\nconst PORT = process.env.PORT || 5000;\napp.listen(PORT, () => {\n  console.log(`Server running on port ${PORT}`);\n});\n\nmodule.exports = app;",
        language: "javascript",
        order: 7,
      },
      {
        id: "b8",
        type: "markdown",
        content: "## Creating Models\n\nLet's define our Mongoose models for users, posts, and comments:",
        order: 8,
      },
      {
        id: "b9",
        type: "code",
        content:
          "// src/models/user.model.js\nconst mongoose = require('mongoose');\nconst bcrypt = require('bcryptjs');\n\nconst userSchema = new mongoose.Schema({\n  username: {\n    type: String,\n    required: true,\n    unique: true,\n    trim: true,\n    minlength: 3,\n    maxlength: 30\n  },\n  email: {\n    type: String,\n    required: true,\n    unique: true,\n    trim: true,\n    lowercase: true\n  },\n  password: {\n    type: String,\n    required: true,\n    minlength: 6\n  },\n  role: {\n    type: String,\n    enum: ['user', 'admin'],\n    default: 'user'\n  }\n}, {\n  timestamps: true\n});\n\n// Hash password before saving\nuserSchema.pre('save', async function(next) {\n  if (!this.isModified('password')) return next();\n  \n  try {\n    const salt = await bcrypt.genSalt(10);\n    this.password = await bcrypt.hash(this.password, salt);\n    next();\n  } catch (error) {\n    next(error);\n  }\n});\n\n// Method to compare passwords\nuserSchema.methods.comparePassword = async function(candidatePassword) {\n  return bcrypt.compare(candidatePassword, this.password);\n};\n\nconst User = mongoose.model('User', userSchema);\n\nmodule.exports = User;",
        language: "javascript",
        order: 9,
      },
      {
        id: "b10",
        type: "code",
        content:
          "// src/models/post.model.js\nconst mongoose = require('mongoose');\n\nconst postSchema = new mongoose.Schema({\n  title: {\n    type: String,\n    required: true,\n    trim: true,\n    minlength: 3,\n    maxlength: 100\n  },\n  content: {\n    type: String,\n    required: true,\n    minlength: 10\n  },\n  author: {\n    type: mongoose.Schema.Types.ObjectId,\n    ref: 'User',\n    required: true\n  },\n  tags: [{\n    type: String,\n    trim: true\n  }],\n  status: {\n    type: String,\n    enum: ['draft', 'published'],\n    default: 'draft'\n  }\n}, {\n  timestamps: true\n});\n\n// Add text index for search\npostSchema.index({ title: 'text', content: 'text' });\n\nconst Post = mongoose.model('Post', postSchema);\n\nmodule.exports = Post;",
        language: "javascript",
        order: 10,
      },
      {
        id: "b11",
        type: "code",
        content:
          "// src/models/comment.model.js\nconst mongoose = require('mongoose');\n\nconst commentSchema = new mongoose.Schema({\n  content: {\n    type: String,\n    required: true,\n    trim: true,\n    minlength: 1,\n    maxlength: 1000\n  },\n  author: {\n    type: mongoose.Schema.Types.ObjectId,\n    ref: 'User',\n    required: true\n  },\n  post: {\n    type: mongoose.Schema.Types.ObjectId,\n    ref: 'Post',\n    required: true\n  }\n}, {\n  timestamps: true\n});\n\nconst Comment = mongoose.model('Comment', commentSchema);\n\nmodule.exports = Comment;",
        language: "javascript",
        order: 11,
      },
      {
        id: "b12",
        type: "markdown",
        content: "## Authentication\n\nLet's implement user authentication with JWT:",
        order: 12,
      },
      {
        id: "b13",
        type: "code",
        content:
          "// src/controllers/auth.controller.js\nconst jwt = require('jsonwebtoken');\nconst User = require('../models/user.model');\nconst { AppError } = require('../utils/error.utils');\n\n// Register a new user\nexports.register = async (req, res, next) => {\n  try {\n    const { username, email, password } = req.body;\n    \n    // Check if user already exists\n    const existingUser = await User.findOne({ $or: [{ email }, { username }] });\n    if (existingUser) {\n      return next(new AppError('User with that email or username already exists', 400));\n    }\n    \n    // Create new user\n    const user = new User({ username, email, password });\n    await user.save();\n    \n    // Generate token\n    const token = jwt.sign(\n      { id: user._id, role: user.role },\n      process.env.JWT_SECRET,\n      { expiresIn: '1d' }\n    );\n    \n    // Return user info (without password) and token\n    res.status(201).json({\n      success: true,\n      data: {\n        user: {\n          id: user._id,\n          username: user.username,\n          email: user.email,\n          role: user.role\n        },\n        token\n      }\n    });\n  } catch (error) {\n    next(error);\n  }\n};\n\n// Login user\nexports.login = async (req, res, next) => {\n  try {\n    const { email, password } = req.body;\n    \n    // Check if user exists\n    const user = await User.findOne({ email });\n    if (!user) {\n      return next(new AppError('Invalid credentials', 401));\n    }\n    \n    // Check if password is correct\n    const isMatch = await user.comparePassword(password);\n    if (!isMatch) {\n      return next(new AppError('Invalid credentials', 401));\n    }\n    \n    // Generate token\n    const token = jwt.sign(\n      { id: user._id, role: user.role },\n      process.env.JWT_SECRET,\n      { expiresIn: '1d' }\n    );\n    \n    // Return user info and token\n    res.status(200).json({\n      success: true,\n      data: {\n        user: {\n          id: user._id,\n          username: user.username,\n          email: user.email,\n          role: user.role\n        },\n        token\n      }\n    });\n  } catch (error) {\n    next(error);\n  }\n};\n\n// Get current user\nexports.getCurrentUser = async (req, res, next) => {\n  try {\n    const user = await User.findById(req.user.id).select('-password');\n    \n    if (!user) {\n      return next(new AppError('User not found', 404));\n    }\n    \n    res.status(200).json({\n      success: true,\n      data: user\n    });\n  } catch (error) {\n    next(error);\n  }\n};",
        language: "javascript",
        order: 13,
      },
      {
        id: "b14",
        type: "markdown",
        content:
          "## Authentication Middleware\n\nLet's create middleware to protect routes that require authentication:",
        order: 14,
      },
      {
        id: "b15",
        type: "code",
        content:
          "// src/middleware/auth.middleware.js\nconst jwt = require('jsonwebtoken');\nconst { AppError } = require('../utils/error.utils');\nconst User = require('../models/user.model');\n\nexports.protect = async (req, res, next) => {\n  try {\n    // Get token from header\n    const authHeader = req.headers.authorization;\n    let token;\n    \n    if (authHeader && authHeader.startsWith('Bearer')) {\n      token = authHeader.split(' ')[1];\n    }\n    \n    if (!token) {\n      return next(new AppError('Not authorized to access this route', 401));\n    }\n    \n    // Verify token\n    const decoded = jwt.verify(token, process.env.JWT_SECRET);\n    \n    // Check if user still exists\n    const user = await User.findById(decoded.id);\n    if (!user) {\n      return next(new AppError('User not found', 404));\n    }\n    \n    // Add user to request object\n    req.user = {\n      id: user._id,\n      role: user.role\n    };\n    \n    next();\n  } catch (error) {\n    if (error.name === 'JsonWebTokenError') {\n      return next(new AppError('Invalid token', 401));\n    }\n    if (error.name === 'TokenExpiredError') {\n      return next(new AppError('Token expired', 401));\n    }\n    next(error);\n  }\n};\n\n// Restrict to certain roles\nexports.restrictTo = (...roles) => {\n  return (req, res, next) => {\n    if (!roles.includes(req.user.role)) {\n      return next(new AppError('Not authorized to perform this action', 403));\n    }\n    next();\n  };\n};",
        language: "javascript",
        order: 15,
      },
      {
        id: "b16",
        type: "markdown",
        content: "## Error Handling\n\nLet's create a custom error class and error handling middleware:",
        order: 16,
      },
      {
        id: "b17",
        type: "code",
        content:
          "// src/utils/error.utils.js\nclass AppError extends Error {\n  constructor(message, statusCode) {\n    super(message);\n    this.statusCode = statusCode;\n    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';\n    this.isOperational = true;\n\n    Error.captureStackTrace(this, this.constructor);\n  }\n}\n\nmodule.exports = { AppError };",
        language: "javascript",
        order: 17,
      },
      {
        id: "b18",
        type: "code",
        content:
          "// src/middleware/error.middleware.js\nconst { AppError } = require('../utils/error.utils');\n\nexports.errorHandler = (err, req, res, next) => {\n  let error = { ...err };\n  error.message = err.message;\n  \n  // Log error for debugging\n  console.error('Error:', err);\n\n  // Mongoose validation error\n  if (err.name === 'ValidationError') {\n    const message = Object.values(err.errors).map(val => val.message).join(', ');\n    error = new AppError(message, 400);\n  }\n  \n  // Mongoose duplicate key error\n  if (err.code === 11000) {\n    const field = Object.keys(err.keyValue)[0];\n    const value = err.keyValue[field];\n    const message = `Duplicate field value: ${field} with value: ${value}`;\n    error = new AppError(message, 400);\n  }\n  \n  // Mongoose cast error (invalid ID)\n  if (err.name === 'CastError') {\n    const message = `Invalid ${err.path}: ${err.value}`;\n    error = new AppError(message, 400);\n  }\n  \n  // Send response\n  res.status(error.statusCode || 500).json({\n    success: false,\n    error: error.message || 'Server Error',\n    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })\n  });\n};",
        language: "javascript",
        order: 18,
      },
      {
        id: "b19",
        type: "markdown",
        content:
          "## Conclusion\n\nThis notebook has covered the essential components of building a RESTful API with Node.js and Express. We've implemented:\n\n- Project structure and setup\n- MongoDB models with Mongoose\n- User authentication with JWT\n- Error handling middleware\n\nIn a real-world application, you would also need to implement:\n\n- Complete CRUD operations for posts and comments\n- Input validation with Joi\n- Testing with Jest and Supertest\n- API documentation with Swagger\n- Deployment to a cloud provider\n\nThe complete code for this project is available in the GitHub repository linked below.",
        order: 19,
      },
    ],
    comments: [
      {
        id: "c1",
        userId: "u1", // Sarah Johnson
        content: "Great tutorial! I especially like the error handling approach.",
        blockId: "b18",
        createdAt: "2023-04-25",
        updatedAt: "2023-04-25",
      },
      {
        id: "c2",
        userId: "u4", // Alex Rodriguez
        content: "This is exactly what I needed for my project. Could you add a section on file uploads?",
        createdAt: "2023-04-28",
        updatedAt: "2023-04-28",
      },
    ],
    tags: ["Node.js", "Express", "API", "Backend", "MongoDB"],
    isPublic: true,
    views: 980,
    likes: 142,
    forks: 35,
    createdAt: "2023-04-15",
    updatedAt: "2023-04-30",
  },
]
