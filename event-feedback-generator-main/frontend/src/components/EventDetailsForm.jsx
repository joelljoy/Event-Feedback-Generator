import { useState } from 'react';
import './EventDetailsForm.css';

export default function EventDetailsForm({ eventType, onFormGenerated }) {
  const [eventName, setEventName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [learningOutcomes, setLearningOutcomes] = useState('');
  const [numQuestions, setNumQuestions] = useState(6);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/generate-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          eventType,
          eventName,
          eventDate,
          learningOutcomes,
          numQuestions,
        }),
      });

      const data = await response.json();

      if (data.success) {
        onFormGenerated(data);
      } else {
        setError(data.error || 'Failed to generate form');
      }
    } catch (err) {
      setError('Error connecting to server: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>{eventType}</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Event Name *</label>
          <input
            type="text"
            value={eventName}
            onChange={(e) => setEventName(e.target.value)}
            placeholder="e.g., React Basics Workshop"
            required
          />
        </div>

        <div className="form-group">
          <label>Event Date *</label>
          <input
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Learning Outcomes *</label>
          <textarea
            value={learningOutcomes}
            onChange={(e) => setLearningOutcomes(e.target.value)}
            placeholder="• Students learned React hooks (useState, useEffect)&#10;• Understanding of API integration&#10;• Built a complete todo application&#10;• Learned component composition"
            rows={8}
            required
          />
          <small>Describe what participants learned from this event</small>
        </div>

        <div className="form-group">
          <label>Number of Questions to Generate *</label>
          <select 
            value={numQuestions} 
            onChange={(e) => setNumQuestions(e.target.value)}
          >
            {[5, 6, 7, 8, 9, 10].map(num => (
              <option key={num} value={num}>{num} questions</option>
            ))}
          </select>
        </div>

        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? '⏳ Generating Form...' : '🚀 Generate Feedback Form'}
        </button>
      </form>
    </div>
  );
}