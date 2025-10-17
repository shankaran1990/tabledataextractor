process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/extract-all-tables', async (req, res) => {
  const { url } = req.body;
  try {
    const { data } = await axios.get(url);
    const $ = cheerio.load(data);

    const tables = $('table');
    if (!tables.length) {
      return res.status(404).json({ error: 'No tables found on the page' });
    }

    const allTables = [];

    tables.each((i, table) => {
      const headers = [];
      const rows = [];

      $(table).find('tr').each((j, row) => {
        const cells = $(row).find('th, td');
        const rowData = [];
        cells.each((k, cell) => {
          const rawText = $(cell).text().trim();
const text = rawText.includes('\n')
  ? rawText.split('\n').map(item => item.trim()).filter(Boolean)
  : rawText;

          if (j === 0) headers.push(text);
          else rowData.push(text);
        });
        if (j > 0) {
          const rowObj = {};
          headers.forEach((h, idx) => {
            rowObj[h] = rowData[idx];
          });
          rows.push(rowObj);
        }
      });

      allTables.push({
        tableIndex: i,
        headers,
        rows
      });
    });

    res.json({ tables: allTables });
  } catch (err) {
    res.status(500).json({ error: 'Failed to extract tables', details: err.message });
  }
});


app.listen(3001, () => console.log('✅ Server running on http://localhost:3001'));
