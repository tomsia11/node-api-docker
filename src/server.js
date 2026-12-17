const { app } = require('./app');

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`REST API server running on port ${port}`));
