# Data Entry System

A simple web-based data entry system that stores data in an Excel file.

## Features

- ✨ Modern, responsive UI with gradient design
- 📝 Add, view, and delete data entries
- 💾 Save data to Excel file (data.xlsx)
- 🔄 Automatically loads existing data on startup
- ✅ Form validation
- 🗑️ Delete individual entries

## Installation

1. Install dependencies:
```bash
npm install
```

## Usage

1. Start the server:
```bash
npm start
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

3. Use the form to add new entries with:
   - Name (required)
   - Email (required)
   - Phone (optional)
   - Notes (optional)

4. Click "Add Entry" to add the entry to the table

5. Click "💾 Save All to Excel" to save all entries to the Excel file

## Data Storage

- Data is stored in `data.xlsx` in the project root
- The Excel file is automatically created on first run
- All data persists between sessions

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js, Express
- **Excel Processing**: SheetJS (xlsx)
- **Port**: 3000

## API Endpoints

- `GET /api/data` - Retrieve all data from Excel
- `POST /api/data` - Save data to Excel

## Notes

- Make sure port 3000 is available
- The server must be running for the website to function
- Data is only persisted when you click the "Save All to Excel" button
