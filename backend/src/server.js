const express = require('express');
const multer = require('multer');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || '');
if (!process.env.GOOGLE_GEMINI_API_KEY) {
  console.error('ERROR: Gemini API key is missing. Please check your .env file.');
}

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const upload = multer({ dest: 'uploads/' });

app.post('/api/process-file', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file provided' });
    }

    const filePath = path.join(__dirname, '..', req.file.path);
    const fileContent = fs.readFileSync(filePath, 'utf8');

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    
    const prompt = `
      Extract food menu items from the following text. The text might be from a WhatsApp chat or any other source.
      Format the response as a JSON array of menu items with the following structure:
      {
        "menuItems": [
          {
            "name": "Item name",
            "description": "Item description if available",
            "price": "Price if available",
            "category": "Category if available (e.g., Appetizer, Main Course, Dessert)"
          }
        ]
      }
      
      Only include items that are clearly food menu items. If no menu items are found, return an empty array.
      
      Here's the text:
      ${fileContent}
    `;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    let menuData;
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        menuData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No valid JSON found in the response');
      }
    } catch (error) {
      console.error('Error parsing JSON response:', error);
      return res.status(500).json({ error: 'Failed to parse menu data' });
    }

    return res.json(menuData);
  } catch (error) {
    console.error('Error processing file:', error);
    return res.status(500).json({ error: 'Failed to process file' });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

module.exports = app;