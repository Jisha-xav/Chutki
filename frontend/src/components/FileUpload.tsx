import React, { useCallback } from 'react';

interface FileUploadProps {
  onFileProcessed: (data: any) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileProcessed, setLoading, setError }) => {
  const handleFileChange = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    
    if (file.type !== 'text/plain') {
      setError('Please upload a .txt file');
      return;
    }
    
    setLoading(true);
    setError('');
    
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await fetch('http://localhost:3001/api/process-file', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('Failed to process file');
      }
      
      const data = await response.json();
      onFileProcessed(data);
      setLoading(false);
    } catch (error: any) {
      console.error('Error processing file:', error);
      setError(`Error processing file: ${error.message || 'Please try again.'}`);
      setLoading(false);
    }
  }, [onFileProcessed, setLoading, setError]);
  
  return (
    <div className="file-upload">
      <label htmlFor="file-input" className="upload-label">
        <div className="upload-area">
          <p>Drag & drop a text file here, or click to select</p>
          <p className="small-text">Only .txt files are accepted</p>
        </div>
      </label>
      <input 
        id="file-input"
        type="file" 
        accept=".txt"
        onChange={handleFileChange}
        className="file-input"
      />
    </div>
  );
};

export default FileUpload;