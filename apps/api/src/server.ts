import app from "./app";
import { connectDB } from "./config/db";

const PORT = process.env.PORT || 8003;

const startSever = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`API running on port: http://localhost:${PORT}`);
  });
}


startSever();
