import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import EventDetailsForm from './components/EventDetailsForm';
import FormLinkDisplay from './components/FormLinkDisplay';
import TechnicalDescriptionForm from './components/TechnicalDescriptionForm';
import Footer from './components/Footer';

function App() {
  const [selectedTool, setSelectedTool] = useState(null);
  const [formUrl, setFormUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFormSubmit = async (formData) => {
    setLoading(true);
    setError('');
    setFormUrl('');

    try {
      const response = await fetch('http://localhost:5000/api/generate-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setFormUrl(data.formUrl);
      } else {
        setError(data.error || 'Failed to generate form');
      }
    } catch (err) {
      setError('Failed to connect to server. Please try again.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormUrl('');
    setError('');
    setSelectedTool(null);
  };

  return (
    <div className="app">
      <Header />
      
      <main className="main-content">
        <div className="container">
          {!selectedTool ? (
            // Tool Selection Screen
            <div className="tool-selection">
              <div className="welcome-section">
                <h1 className="main-title">📋 FCRIT Form Generator</h1>
                <p className="subtitle">Select a tool below to get started</p>
              </div>

              <div className="tool-buttons">
                <button 
                  className="tool-btn feedback-btn"
                  onClick={() => setSelectedTool('feedback')}
                >
                  <span className="tool-icon">🎯</span>
                  <span className="tool-name">Feedback Form Generator</span>
                  <span className="tool-desc">Create AI-powered feedback forms for events</span>
                </button>

                <button 
                  className="tool-btn description-btn"
                  onClick={() => setSelectedTool('description')}
                >
                  <span className="tool-icon">📝</span>
                  <span className="tool-name">Technical Description Generator</span>
                  <span className="tool-desc">Generate technical descriptions for activities</span>
                </button>
              </div>
            </div>
          ) : selectedTool === 'feedback' ? (
            // Feedback Form Generator
            <div className="tool-content">
              <div className="tool-header">
                <button className="back-btn" onClick={handleReset}>
                  ← Back
                </button>
                <h2>🎯 Feedback Form Generator</h2>
              </div>

              {!formUrl ? (
                <>
                  {error && (
                    <div className="error-message">
                      <p>❌ {error}</p>
                    </div>
                  )}
                  <EventDetailsForm onFormSubmit={handleFormSubmit} loading={loading} />
                </>
              ) : (
                <FormLinkDisplay formUrl={formUrl} onReset={handleReset} />
              )}
            </div>
          ) : (
            // Technical Description Generator
            <div className="tool-content">
              <div className="tool-header">
                <button className="back-btn" onClick={handleReset}>
                  ← Back
                </button>
                <h2>📝 Technical Description Generator</h2>
              </div>
              <TechnicalDescriptionForm />
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;