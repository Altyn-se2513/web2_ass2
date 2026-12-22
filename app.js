const express = require('express');
const profileRoutes = require('./routes/profileRoutes');
const { notFound, errorHandler } = require('./middleware/errors');

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(express.json());
app.use('/api/profiles', profileRoutes);
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});