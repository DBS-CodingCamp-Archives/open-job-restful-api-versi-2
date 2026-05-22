import app from './app.js';
import { ENV } from './utils/env.js';

app.listen(ENV.PORT, () => {
  console.log(`Server is running on http://${ENV.HOST}:${ENV.PORT}`);
});
