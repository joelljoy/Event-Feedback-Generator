const { google } = require('googleapis');
const { getAuthClient } = require('./googleAuth');

async function createGoogleForm({ title, eventType, eventDate, aiQuestions }) {
  try {
    const auth = await getAuthClient();
    const forms = google.forms({ version: 'v1', auth });
    
    console.log('📝 Creating Google Form:', title);
    
    // Step 1: Create form
    const createResponse = await forms.forms.create({
      requestBody: {
        info: {
          title: title,
          documentTitle: title,
        }
      }
    });
    
    const formId = createResponse.data.formId;
    console.log('✅ Form created with ID:', formId);
    
    // Step 2: Define all questions
    const fixedQuestionsStart = [
      {
        title: 'Name',
        questionType: 'textQuestion',
        required: true
      },
      {
        title: 'Roll Number',
        questionType: 'textQuestion',
        required: true
      },
      {
        title: 'Division',
        questionType: 'textQuestion',
        required: true
      },
      {
        title: 'Department',
        questionType: 'textQuestion',
        required: true
      },
      {
        title: 'How was the overall session/event?',
        questionType: 'scaleQuestion',
        scaleConfig: { low: 1, high: 5, lowLabel: 'Poor', highLabel: 'Excellent' },
        required: true
      }
    ];
    
    // Fixed question at the end
    const fixedQuestionEnd = {
      title: 'Any suggestions for improvement or additional feedback?',
      questionType: 'paragraphQuestion',
      required: false
    };
    
    // Step 3: Combine all questions
    const allQuestions = [...fixedQuestionsStart, ...aiQuestions, fixedQuestionEnd];
    
    // Step 4: Create batch update requests
    const requests = [];
    
    allQuestions.forEach((q, index) => {
      const qType = q.type || q.questionType;
      
      let item = {
        title: q.question || q.title
      };
      
      // Build the question structure based on type
      if (qType === 'SCALE' || qType === 'scaleQuestion') {
        item.questionItem = {
          question: {
            required: q.required !== false,
            scaleQuestion: q.scaleConfig || {
              low: 1,
              high: 5,
              lowLabel: 'Poor',
              highLabel: 'Excellent'
            }
          }
        };
      } else if (qType === 'CHOICE_GRID' || qType === 'RADIO') {
        // FIXED: Properly format options
        let options = [
          { value: 'Yes' },
          { value: 'No' },
          { value: 'Somewhat' }
        ];
        
        // If question has custom options, format them correctly
        if (q.options && Array.isArray(q.options)) {
          options = q.options.map(opt => {
            // If option is already an object with 'value' property, use it
            if (typeof opt === 'object' && opt.value) {
              return opt;
            }
            // If option is a string, wrap it in an object
            return { value: opt };
          });
        }
        
        item.questionItem = {
          question: {
            required: q.required !== false,
            choiceQuestion: {
              type: 'RADIO',
              options: options
            }
          }
        };
      } else if (qType === 'PARAGRAPH' || qType === 'paragraphQuestion') {
        item.questionItem = {
          question: {
            required: q.required !== false,
            textQuestion: {
              paragraph: true
            }
          }
        };
      } else {
        // Default to short answer (textQuestion)
        item.questionItem = {
          question: {
            required: q.required !== false,
            textQuestion: {}
          }
        };
      }
      
      requests.push({
        createItem: {
          item: item,
          location: { index }
        }
      });
    });
    
    // Step 5: Add questions to form
    console.log('📤 Sending batch update with', requests.length, 'questions...');
    
    await forms.forms.batchUpdate({
      formId,
      requestBody: { requests }
    });
    
    console.log('✅ Added', allQuestions.length, 'questions to form');
    console.log('   - Fixed questions (start): 5');
    console.log('   - AI-generated questions:', aiQuestions.length);
    console.log('   - Fixed question (end): 1 (suggestions)');
    
    // Step 6: Return form URL
    const formUrl = createResponse.data.responderUri;
    console.log('🔗 Form URL:', formUrl);
    
    return formUrl;
    
  } catch (error) {
    console.error('❌ Google Forms Error:', error.message);
    console.error('Full error:', error);
    
    if (error.message.includes('insufficient authentication')) {
      throw new Error('Google authentication failed. Please check your credentials and refresh token.');
    }
    
    throw error;
  }
}

module.exports = { createGoogleForm };