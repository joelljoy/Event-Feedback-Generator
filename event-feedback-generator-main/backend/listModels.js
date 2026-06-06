require('dotenv').config();
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

async function listModels() {
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
  
  if (!GEMINI_API_KEY) {
    console.error('❌ API Key not found!');
    return;
  }
  
  console.log('🔑 API Key:', GEMINI_API_KEY.substring(0, 10) + '...');
  
  const url = `https://generativelanguage.googleapis.com/v1/models?key=${GEMINI_API_KEY}`;
  
  try {
    console.log('\n📋 Fetching available models...\n');
    
    const response = await fetch(url);
    
    if (!response.ok) {
      const error = await response.text();
      console.error('❌ Error:', error);
      return;
    }
    
    const data = await response.json();
    
    console.log('✅ Available Models:\n');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    if (data.models && data.models.length > 0) {
      data.models.forEach((model, index) => {
        console.log(`${index + 1}. ${model.name}`);
        console.log(`   Display Name: ${model.displayName}`);
        console.log(`   Description: ${model.description}`);
        console.log(`   Supported Methods: ${model.supportedGenerationMethods?.join(', ')}`);
        console.log('');
      });
      
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('\n💡 Look for models that support "generateContent"');
      console.log('💡 Use the model name (e.g., "models/gemini-pro")');
      
    } else {
      console.log('❌ No models found!');
    }
    
  } catch (error) {
    console.error('❌ Exception:', error.message);
  }
}

listModels();