import { useState } from 'react';
import './index.css';

interface ContentData {
  title: string;
  intro: string;
  points: string[];
  conclusion: string;
}

function App() {
  const [topic, setTopic] = useState('');
  const [keywords, setKeywords] = useState('');
  const [result, setResult] = useState<ContentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      // In production specific logic, we'd use an ENV var, but here we assume localhost:3000
      const response = await fetch('http://localhost:3000/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          topic,
          keywords: keywords.split(',').map(k => k.trim()).filter(k => k),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch content');
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1>✨ SEO AI Content Generator</h1>

      <div className="container">
        {/* Input Section */}
        <div className="card input-section">
          <h2>Create Content</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="topic">Topic / Main Subject</label>
              <input
                id="topic"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Artificial Intelligence in 2024"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="keywords">Keywords (comma separated)</label>
              <input
                id="keywords"
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="e.g. SEO, Automation, LLM"
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? 'Generating Magic...' : 'Generate SEO Content'}
            </button>
          </form>

          {error && <div style={{ color: '#ef4444', marginTop: '1rem' }}>{error}</div>}
        </div>

        {/* Output Section */}
        <div className="card output-section">
          {loading ? (
            <div className="loading-spinner">Generando contenido único y optimizado...</div>
          ) : result ? (
            <div className="result-content">
              <h2>{result.title}</h2>
              <p className="intro">{result.intro}</p>

              <h3>Key Points</h3>
              <ul className="key-points">
                {result.points.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>

              <div className="conclusion">
                {result.conclusion}
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)', paddingTop: '2rem' }}>
              <p>Your AI-generated content will appear here.</p>
              <p>Try entering a topic to get started.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
