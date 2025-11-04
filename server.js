const express = require('express');
const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;
const EXCEL_FILE = path.join(__dirname, 'data.xlsx');

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Initialize Excel file if it doesn't exist
function initializeExcelFile() {
  if (!fs.existsSync(EXCEL_FILE)) {
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet([
      ['Name', 'Email', 'Phone', 'Notes']
    ]);
    XLSX.utils.book_append_sheet(wb, ws, 'Data');
    XLSX.writeFile(wb, EXCEL_FILE);
    console.log('Created new Excel file');
  }
}

// GET endpoint to read data from Excel
app.get('/api/data', (req, res) => {
  try {
    if (!fs.existsSync(EXCEL_FILE)) {
      initializeExcelFile();
    }

    const workbook = XLSX.readFile(EXCEL_FILE);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet, { defval: '' });

    res.json({ success: true, data });
  } catch (error) {
    console.error('Error reading Excel file:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST endpoint to save data to Excel
app.post('/api/data', (req, res) => {
  try {
    const { data } = req.body;

    if (!Array.isArray(data)) {
      return res.status(400).json({ success: false, error: 'Data must be an array' });
    }

    // Read existing workbook or create new one
    let workbook;
    if (fs.existsSync(EXCEL_FILE)) {
      workbook = XLSX.readFile(EXCEL_FILE);
    } else {
      workbook = XLSX.utils.book_new();
    }

    // Convert data to worksheet
    const worksheet = XLSX.utils.json_to_sheet(data);
    
    // Replace or add the sheet
    if (workbook.SheetNames.length > 0) {
      workbook.Sheets[workbook.SheetNames[0]] = worksheet;
    } else {
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Data');
    }

    // Write to file
    XLSX.writeFile(workbook, EXCEL_FILE);

    res.json({ success: true, message: 'Data saved successfully' });
  } catch (error) {
    console.error('Error saving to Excel file:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Initialize Excel file on startup
initializeExcelFile();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Excel file: ${EXCEL_FILE}`);
});
