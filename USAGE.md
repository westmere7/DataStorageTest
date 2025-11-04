# How to Use the Data Entry System

## Quick Start

1. **Start the server:**
   ```bash
   npm start
   ```

2. **Open your browser:**
   Navigate to `http://localhost:3000`

3. **Add data:**
   - Fill in the form with Name, Email, Phone, and Notes
   - Click "Add Entry" to add it to the table
   - Add as many entries as you need

4. **Save to Excel:**
   - Click the "💾 Save All to Excel" button
   - Your data will be saved to `data.xlsx`

5. **View existing data:**
   - When you reload the page, all saved data automatically appears
   - The data persists in the Excel file

## Features

### Data Entry Form
- **Name** (required): Enter the person's name
- **Email** (required): Enter a valid email address
- **Phone** (optional): Enter a phone number
- **Notes** (optional): Add any additional notes

### Data Management
- **Add Entry**: Adds a new row to the table
- **Delete**: Remove individual entries (click the Delete button in each row)
- **Save All**: Persist all data to the Excel file
- **Auto-load**: Data automatically loads when you open the page

### Excel File
- Located at: `/workspace/data.xlsx`
- Format: Microsoft Excel 2007+ (.xlsx)
- Can be opened with Excel, LibreOffice, Google Sheets, etc.
- Data structure:
  - Column A: Name
  - Column B: Email
  - Column C: Phone
  - Column D: Notes

## Important Notes

⚠️ **Remember to click "Save All to Excel" after making changes!**
- Adding entries only updates the display
- Changes are not persisted until you click Save
- A success message will confirm when data is saved

🔄 **The server must be running**
- The website requires the Node.js server to function
- Use `npm start` to start the server
- The server runs on port 3000

## Troubleshooting

**Problem: Can't connect to the website**
- Solution: Make sure the server is running (`npm start`)
- Check that port 3000 is not being used by another application

**Problem: Data not saving**
- Solution: Click the "💾 Save All to Excel" button
- Check for error messages in the browser

**Problem: Old data not loading**
- Solution: Make sure `data.xlsx` exists in the workspace folder
- Refresh the page
- Check browser console for errors

## Advanced Usage

### Editing the Excel File Directly
You can edit `data.xlsx` directly with Excel or any spreadsheet application:
1. Stop the server
2. Open `data.xlsx` in your spreadsheet application
3. Make your changes
4. Save the file
5. Restart the server
6. Refresh the web page

### Changing the Data Fields
To add or modify fields, edit:
1. `server.js` - Update the Excel column headers
2. `index.html` - Update the form and table structure

Enjoy your data entry system! 📊
