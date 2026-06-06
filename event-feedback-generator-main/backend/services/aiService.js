const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

async function generateQuestions({ eventType, learningOutcomes, numQuestions }) {
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
  
  if (!GEMINI_API_KEY) {
    console.error('❌ GEMINI_API_KEY not found in .env file!');
    return generateFallbackQuestions(eventType, numQuestions);
  }
  
  // Use gemini-2.5-flash-lite model (working!)
  const GEMINI_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`;

  const prompt = `You are an expert in creating educational feedback forms for "${eventType}".

Generate exactly ${numQuestions} specific feedback questions based on these learning outcomes:

${learningOutcomes}

Requirements:
1. Questions must assess understanding and satisfaction with the event
2. Mix question types: SCALE (ratings 1-5), CHOICE_GRID (yes/no), PARAGRAPH (text)
3. Make questions SPECIFIC to the learning outcomes provided
4. Keep questions clear, concise, and professional
5. Focus on actionable feedback

Return ONLY a valid JSON array (no markdown, no extra text):
[
  {"question": "How would you rate your understanding of [specific topic from outcomes]?", "type": "SCALE"},
  {"question": "Can you apply [specific skill from outcomes] in real scenarios?", "type": "CHOICE_GRID"},
  {"question": "What was the most valuable aspect of learning [specific topic]?", "type": "PARAGRAPH"}
]

Generate exactly ${numQuestions} questions now.`;

  try {
    console.log('🔑 API Key:', GEMINI_API_KEY.substring(0, 10) + '...');
    console.log('🤖 Model: gemini-2.5-flash-lite');
    console.log('🌐 Generating questions...');
    
    const response = await fetch(GEMINI_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: 2048,
          topP: 0.95,
        }
      })
    });

    console.log('📡 Status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ API Error:', errorText);
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
      throw new Error('Invalid API response');
    }
    
    const text = data.candidates[0].content.parts[0].text;
    
    console.log('🤖 Raw AI Response:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(text.substring(0, 200) + '...');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    // Clean response - remove markdown
    let cleanedText = text.trim();
    cleanedText = cleanedText.replace(/```json\n?/g, '');
    cleanedText = cleanedText.replace(/```\n?/g, '');
    cleanedText = cleanedText.trim();
    
    // Extract JSON
    const jsonMatch = cleanedText.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      console.error('❌ No JSON found');
      throw new Error('Could not parse AI response');
    }
    
    const questions = JSON.parse(jsonMatch[0]);
    
    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error('Invalid questions array');
    }
    
    const validQuestions = questions.filter(q => q.question && q.type);
    
    if (validQuestions.length === 0) {
      throw new Error('No valid questions');
    }
    
    console.log(`✅ Generated ${validQuestions.length} AI questions`);
    validQuestions.forEach((q, i) => {
      console.log(`   ${i+1}. ${q.question.substring(0, 60)}... [${q.type}]`);
    });
    
    return validQuestions;

  } catch (error) {
    console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.error('❌ AI Failed:', error.message);
    console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    console.log('⚠️  Using fallback questions');
    return generateFallbackQuestions(eventType, numQuestions);
  }
}

async function generateTechnicalDescription({ activityName, learningOutcomes }) {
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
  
  if (!GEMINI_API_KEY) {
    console.error('❌ GEMINI_API_KEY not found in .env file!');
    throw new Error('API key not configured');
  }
  
  const GEMINI_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`;

  const prompt = `You are an expert in writing technical descriptions for educational programs and activities.

Activity/Program: "${activityName}"

Technical Learning Outcomes:
${learningOutcomes}

Write a professional technical description paragraph (80-120 words) that:
1. Starts with "The program focused on..." or "The activity focused on..."
2. Describes the main focus and foundation provided
3. Mentions key tools, technologies, or methodologies used
4. Highlights what participants explored or learned
5. Mentions expert involvement or resource persons if relevant
6. Maintains a formal, technical tone
7. Is written in past tense (as if the activity already happened)

Return ONLY the paragraph text, no extra formatting, no title, no bullet points. Just the descriptive paragraph.`;

  try {
    console.log('🌐 Calling Gemini API for description...');
    
    const response = await fetch(GEMINI_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 300,
          topP: 0.9,
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ API Error:', errorText);
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
      throw new Error('Invalid API response');
    }
    
    const description = data.candidates[0].content.parts[0].text.trim();
    
    console.log('✅ Description generated successfully');
    
    return description;

  } catch (error) {
    console.error('❌ AI Error:', error.message);
    throw new Error('Failed to generate description. Please try again.');
  }
}
function generateFallbackQuestions(eventType, numQuestions) {
  console.log(`⚠️  Generating ${numQuestions} fallback questions`);
  
  const fallbackQuestions = [
    { question: `How would you rate the overall quality of this ${eventType.toLowerCase()}?`, type: 'SCALE' },
    { question: 'Did the content meet your expectations?', type: 'CHOICE_GRID' },
    { question: 'How confident do you feel applying what you learned?', type: 'SCALE' },
    { question: 'What was the most valuable aspect of this event?', type: 'PARAGRAPH' },
    { question: 'Would you recommend this event to others?', type: 'CHOICE_GRID' },
    { question: 'Rate the quality of the content delivery', type: 'SCALE' },
    { question: 'Did the event cover the topics adequately?', type: 'CHOICE_GRID' },
    { question: 'What suggestions do you have for improvement?', type: 'PARAGRAPH' },
    { question: 'How well organized was the event?', type: 'SCALE' },
    { question: 'Any additional comments or feedback?', type: 'PARAGRAPH' }
  ];
  
  return fallbackQuestions.slice(0, parseInt(numQuestions));
}

module.exports = { generateQuestions,
  generateTechnicalDescription
 };