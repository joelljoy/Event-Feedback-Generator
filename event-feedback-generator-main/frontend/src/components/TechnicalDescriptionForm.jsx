import { useState } from 'react';
import './TechnicalDescriptionForm.css';

function TechnicalDescriptionForm() {
  const [formData, setFormData] = useState({
    activityName: '',
    learningOutcomes: ''
  });
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setDescription('');

    try {
      const response = await fetch('http://localhost:5000/api/generate-description', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setDescription(data.description);
      } else {
        setError(data.error || 'Failed to generate description');
      }
    } catch (err) {
      setError('Failed to connect to server. Please try again.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(description);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleReset = () => {
    setDescription('');
    setError('');
    setFormData({
      activityName: '',
      learningOutcomes: ''
    });
  };

  if (description) {
    return (
      <div className="description-result">
        <div className="result-header">
          <h3>✅ Technical Description Generated</h3>
        </div>

        <div className="description-box">
          <p className="description-text">{description}</p>
        </div>

        <div className="result-actions">
          <button className="copy-btn" onClick={handleCopy}>
            {copied ? '✓ Copied!' : '📋 Copy to Clipboard'}
          </button>
          <button className="generate-another-btn" onClick={handleReset}>
            🔄 Generate Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="tech-description-form">
      {error && (
        <div className="error-message">
          <p>❌ {error}</p>
        </div>
      )}

      <div className="form-group">
        <label>Activity/Program Name *</label>
        <input
          type="text"
          name="activityName"
          value={formData.activityName}
          onChange={handleChange}
          placeholder="e.g., Workshop on Quantum Computing"
          required
        />
      </div>

      <div className="form-group">
        <label>Technical Learning Outcomes *</label>
        <textarea
          name="learningOutcomes"
          value={formData.learningOutcomes}
          onChange={handleChange}
          placeholder="List the key topics/skills covered. Example:
- Fundamentals of Quantum Computing, Qubits, and Quantum Gates
- Quantum Circuits and Algorithms
- Quantum Programming with IBM Composer and Qiskit
- Quantum Data Science and Applications"
          rows="8"
          required
        />
        <small className="helper-text">
          Enter the technical topics and skills that will be covered in this activity
        </small>
      </div>

      <button type="submit" disabled={loading} className="generate-btn">
        {loading ? '⏳ Generating Description...' : '✨ Generate Technical Description'}
      </button>
    </form>
  );
}

export default TechnicalDescriptionForm;