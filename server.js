// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Course = require('./models/Course');
const User = require('./models/User');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/teachora')
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// ==================== AUTH ROUTES ====================

// Signup
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log('Signup attempt:', { name, email });

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email. Please login.' });
    }

    const user = new User({
      name: name,
      email: email.toLowerCase(),
      password: password
    });

    await user.save();
    console.log('User created successfully:', user.email);

    const userData = {
      _id: user._id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt
    };

    res.status(201).json({
      message: 'User created successfully',
      user: userData
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('Login attempt:', { email });

    const user = await User.findOne({ email: email.toLowerCase() });
    
    if (!user) {
      return res.status(404).json({ message: 'User not found. Please sign up first.' });
    }

    if (user.isGoogleUser) {
      return res.status(400).json({ message: 'This email is registered with Google. Please use Google Login.' });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid password. Please try again.' });
    }

    user.lastLogin = new Date();
    await user.save();

    const userData = {
      _id: user._id,
      name: user.name,
      email: user.email,
      isGoogleUser: user.isGoogleUser,
      createdAt: user.createdAt,
      lastLogin: user.lastLogin
    };

    res.json({
      message: 'Login successful',
      user: userData
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
});

// Google Login
app.post('/api/auth/google', async (req, res) => {
  try {
    const { name, email, googleId } = req.body;
    console.log('Google login attempt:', { name, email });

    let user = await User.findOne({ email: email.toLowerCase() });

    if (user) {
      if (!user.googleId) {
        user.googleId = googleId;
        user.isGoogleUser = true;
        await user.save();
      }
      user.lastLogin = new Date();
      await user.save();
      console.log('Existing user logged in with Google:', user.email);
    } else {
      user = new User({
        name: name,
        email: email.toLowerCase(),
        googleId: googleId,
        isGoogleUser: true,
        password: null
      });
      await user.save();
      console.log('New user created with Google:', user.email);
    }

    const userData = {
      _id: user._id,
      name: user.name,
      email: user.email,
      isGoogleUser: user.isGoogleUser,
      createdAt: user.createdAt,
      lastLogin: user.lastLogin
    };

    res.json({
      message: 'Google login successful',
      user: userData
    });
  } catch (error) {
    console.error('Google login error:', error);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
});

// Get all users (Admin)
app.get('/api/auth/users', async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ DELETE USER (Admin) - ADD THIS ROUTE
app.delete('/api/auth/user/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if ID is valid
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid user ID format' });
    }
    
    const user = await User.findByIdAndDelete(id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    console.log(`✅ User deleted: ${user.email}`);
    res.json({ 
      message: 'User deleted successfully',
      user: { id: user._id, email: user.email, name: user.name }
    });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
});

// ==================== COURSE ROUTES ====================

// GET all courses
app.get('/api/courses', async (req, res) => {
  try {
    const courses = await Course.find({});
    console.log(`📚 Found ${courses.length} courses`);
    res.json(courses);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// GET single course by ID
app.get('/api/course/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid course ID format' });
    }
    
    const course = await Course.findById(id);
    
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    console.log(`✅ Course found: ${course.title}`);
    res.json(course);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// GET course by title
app.get('/api/course/title/:title', async (req, res) => {
  try {
    const { title } = req.params;
    const course = await Course.findOne({ title: { $regex: title, $options: 'i' } });
    
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create new course
app.post('/api/courses', async (req, res) => {
  try {
    const course = new Course(req.body);
    await course.save();
    console.log(`✅ New course created: ${course.title}`);
    res.status(201).json(course);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// PUT update course
app.put('/api/course/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const course = await Course.findByIdAndUpdate(id, req.body, { new: true });
    
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE course
app.delete('/api/course/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid course ID format' });
    }
    
    const course = await Course.findByIdAndDelete(id);
    
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    console.log(`✅ Course deleted: ${course.title}`);
    res.json({ message: 'Course deleted successfully' });
  } catch (error) {
    console.error('Error deleting course:', error);
    res.status(500).json({ error: error.message });
  }
});

// ==================== PROGRESS ROUTES ====================

// Save user progress
app.post('/api/progress', async (req, res) => {
  try {
    const { userId, courseId, completedVideos, quizScore, certificateIssued } = req.body;
    res.json({ message: 'Progress saved', data: req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user progress
app.get('/api/progress/:userId/:courseId', async (req, res) => {
  try {
    res.json({ completedVideos: [], quizScore: null });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
  console.log(`📝 Test API: http://localhost:${PORT}/api/courses`);
  console.log(`📝 Auth API: http://localhost:${PORT}/api/auth`);
});