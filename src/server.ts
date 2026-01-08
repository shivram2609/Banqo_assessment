import { createApp } from "./app/createApp";

const app = createApp();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
