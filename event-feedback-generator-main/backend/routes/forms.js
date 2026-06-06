const express = require('express');
const router = express.Router();
const { generateQuestions } = require('../services/aiService');
const { createGoogleForm } = require('../services/googleFormsService');

// Existing feedback form route
router.post('/generate-form', async (req, res) => {
  try {
    const { eventName, eventType, eventDate, eventDetails, learningOutcomes, numQuestions = 8 } = req.body;
    
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📋 New Form Generation Request');
    console.log('Event:', eventName);
    console.log('Type:', eventType);
    console.log('Questions needed:', numQuestions);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    console.log('🤖 Step 1: Generating questions with AI...');
    const aiQuestions = await generateQuestions({
      eventType,
      learningOutcomes,
      numQuestions
    });
    
    console.log(`✅ AI generated ${aiQuestions.length} questions\n`);
    
    console.log('📝 Step 2: Creating Google Form...');
    const formUrl = await createGoogleForm({
      title: `${eventName} - Feedback Form`,
      eventType,
      eventDate,
      aiQuestions
    });
    
    console.log('✅ SUCCESS! Form created\n');
    
    res.json({ 
      success: true, 
      formUrl
    });
    
  } catch (error) {
    console.error('❌ ERROR:', error.message);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// NEW: Technical description generation route
router.post('/generate-description', async (req, res) => {
  try {
    const { activityName, learningOutcomes } = req.body;
    
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📝 New Description Generation Request');
    console.log('Activity:', activityName);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    const { generateTechnicalDescription } = require('../services/aiService');
    
    console.log('🤖 Generating technical description...');
    const description = await generateTechnicalDescription({
      activityName,
      learningOutcomes
    });
    
    console.log('✅ Description generated successfully\n');
    
    res.json({ 
      success: true, 
      description
    });
    
  } catch (error) {
    console.error('❌ ERROR:', error.message);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

module.exports = router;