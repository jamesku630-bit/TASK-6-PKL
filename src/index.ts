import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";

import bookRoute from "./routes/book.route";
import { errorHandler } from "./middlewares/error.middleware";

const app = express();
const PORT = 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());


app.use("/api/books", bookRoute);

app.use((req: Request, res: Response, next: NextFunction) => {
    const err = new Error(`Rute ${req.originalUrl} tidak ditemukan`);
    (err as any).status = 404;
    next(err);
});

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});