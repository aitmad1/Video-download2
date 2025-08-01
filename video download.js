const express = require('express');
const bodyParser = require('body-parser');
const { exec } = require('child_process');
const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static(__dirname));

app.post('/api/download', (req, res) => {
  const url = req.body.url;
  if (!url) return res.json({ success: false, error: 'No URL' });

  // Use yt-dlp to get the download URL
  exec(`yt-dlp -f best -g "${url}"`, (error, stdout) => {
    if (error) return res.json({ success: false, error: 'yt-dlp error' });
    const downloadUrl = stdout.trim();
    res.json({ success: true, downloadUrl });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});