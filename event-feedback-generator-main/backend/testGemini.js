require('dotenv').config();
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

async function testGemini() {
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
  
  console.log('🔑 API Key found:', GEMINI_API_KEY ? 'YES' : 'NO');
  
  if (!GEMINI_API_KEY) {
    console.error('❌ GEMINI_API_KEY not found in .env file!');
    return;
  }
  
  // Try gemini-2.5-flash-lite (separate quota)
  const url = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`;
  
  try {
    console.log('\n🌐 Testing Gemini API with gemini-2.5-flash-lite...\n');
    
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: 'Generate a simple JSON array with 3 feedback questions. Format: [{"question": "...", "type": "SCALE"}]' }]
        }]
      })
    });
    
    console.log('📡 HTTP Status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('\n❌ API ERROR RESPONSE:');
      console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.error(errorText);
      console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
      return;
    }
    
    const data = await response.json();
    
    console.log('\n✅ SUCCESS!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    if (data.candidates && data.candidates[0]) {
      const text = data.candidates[0].content.parts[0].text;
      console.log('📝 Generated Text:');
      console.log(text);
    }
    
  } catch (error) {
    console.error('\n❌ EXCEPTION:');
    console.error('Message:', error.message);
  }
}

testGemini();