import { useState } from 'react';
import axios from 'axios';

function App() {
  const [url, setUrl] = useState('');
  const [section, setSection] = useState('');
  const [tableData, setTableData] = useState(null);
  const [error, setError] = useState('');

const handleSubmit = async () => {
  setError('');
  try {
    const res = await axios.post('http://localhost:3001/extract-all-tables', {
      url
    });
    setTableData(res.data.tables);
  } catch (err) {
    setError(err.response?.data?.error || 'Something went wrong');
  }
};


  return (
    <div style={{ padding: '2rem' }}>
      <h2>🌐 Table Extractor</h2>
      <input
        value={url}
        onChange={e => setUrl(e.target.value)}
        placeholder="Enter page URL"
        style={{ width: '100%', marginBottom: '1rem' }}
      />
  
      <button onClick={handleSubmit}>Extract Table</button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

     {tableData && tableData.map((table, idx) => (
  <div key={idx} style={{ marginBottom: '2rem' }}>
    <h4>Table {table.tableIndex}</h4>
    <pre style={{ background: '#f0f0f0', padding: '1rem' }}>
      {JSON.stringify(table.rows, null, 2)}
    </pre>
  </div>
))}
    </div>
  );
}

export default App;
