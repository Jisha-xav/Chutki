import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import ResultsDisplay from './components/ResultsDisplay';
import './App.css';

function App() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileProcessed = (data) => {
    setResults(data);
    setLoading(false);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Food Menu Extractor</h1>
        <p>Upload a text file to extract food menu items using AI</p>
      </header>
      <main>
        <FileUpload 
          onFileProcessed={handleFileProcessed} 
          setLoading={setLoading}
          setError={setError}
        />
        
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
        
        {loading && (
          <div className="loading-message">
            <p>Processing your file...</p>
            <div>This may take a few seconds...</div>
          </div>
        )}
        
        {results && <ResultsDisplay results={results} />}
      </main>
    </div>
  );
}

export default App;