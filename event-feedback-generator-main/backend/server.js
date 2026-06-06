const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Welcome route
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 FCRIT Feedback Form Generator API',
    status: 'running',
    endpoints: {
      generateForm: 'POST /api/generate-form'
    }
  });
});

// API routes
const formsRouter = require('./routes/forms');
app.use('/api', formsRouter);

// Error handling
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('\n╔════════════════════════════════════════╗');
  console.log('║  🚀 FCRIT Feedback Generator Server  ║');
  console.log('╚════════════════════════════════════════╝\n');
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`✅ Frontend should connect to: http://localhost:${PORT}/api\n`);
  console.log('📋 Available endpoints:');
  console.log('   GET  / - API info');
  console.log('   POST /api/generate-form - Create feedback form\n');
  console.log('Press Ctrl+C to stop\n');
});