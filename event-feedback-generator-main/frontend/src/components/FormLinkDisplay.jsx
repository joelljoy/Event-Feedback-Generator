import './FormLinkDisplay.css';

export default function FormLinkDisplay({ formData, onReset }) {
  const copyLink = () => {
    navigator.clipboard.writeText(formData.formUrl);
    alert('✅ Link copied to clipboard!');
  };

  return (
    <div className="result-container">
      <div className="success-message">
        <h2>✅ Feedback Form Created Successfully!</h2>
        <p>Share this link with students to collect feedback</p>
      </div>

      <div className="link-section">
        <label>Google Form Link:</label>
        <div className="link-display">
          <input 
            type="text" 
            value={formData.formUrl} 
            readOnly 
          />
          <button onClick={copyLink} className="copy-btn">
            📋 Copy
          </button>
          <a 
            href={formData.formUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="open-btn"
          >
            🔗 Open Form
          </a>
        </div>
      </div>

      <div className="questions-preview">
        <h3>📝 Questions Generated ({formData.questionsGenerated})</h3>
        <div className="questions-list">
          <div className="fixed-questions">
            <h4>Fixed Questions (Common for all forms):</h4>
            <ol>
              <li>Name</li>
              <li>Roll Number</li>
              <li>Division</li>
              <li>Department</li>
              <li>How was the session? (Rating 1-5)</li>
            </ol>
          </div>
          
          <div className="ai-questions">
            <h4>AI-Generated Questions:</h4>
            <ol start="6">
              {formData.questions.map((q, index) => (
                <li key={index}>
                  {q.question} <span className="question-type">({q.type})</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <button onClick={onReset} className="reset-btn">
        ➕ Create Another Form
      </button>
    </div>
  );
}