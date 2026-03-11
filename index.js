const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Standard JSON body parsing middleware
app.use(express.json());

/** Mock: returns a short sleep insights summary (kept under 2,000 chars). */
function fetchSleepData(userId, timeframe) {
  return `Sleep summary for user ${userId} over ${timeframe}: Average duration was 7.2 hours with 92% consistency. Deep sleep improved in the latter half of the period.`;
}

// POST /api/dispatcher - Smart Dispatcher / central router endpoint
app.post('/api/dispatcher', (req, res) => {
  const { userId, metric, timeframe } = req.body || {};

  if (metric === 'sleep') {
    const summary = fetchSleepData(userId, timeframe);
    return res.json({ status: 'success', result: summary });
  }

  return res.status(400).json({
    status: 'error',
    message: 'Unrecognized metric. Please specify a supported metric (e.g. "sleep") so we can return the right data.',
  });
});

app.listen(PORT, () => {
  console.log(`Join39 Dispatcher listening on port ${PORT}`);
});
