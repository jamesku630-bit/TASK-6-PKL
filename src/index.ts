import express, { Request, Response } from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

interface Book {
    id: number;
    title: string;
    author: string;
    year: number;
}

let books: Book[] = [];

app.get("/books", (req: Request, res: Response) => {
    res.json(books);
});

app.get("/books/:id", (req: Request, res: Response) => {
    res.json(books.find(b => b.id == Number(req.params.id)));
});

app.post("/books", (req: Request, res: Response) => {
    const book = { id: books.length + 1, ...req.body };
    books.push(book);
    res.status(201).json(book);
});

app.put("/books/:id", (req: Request, res: Response) => {
    const book = books.find(b => b.id == Number(req.params.id));
    if (book) Object.assign(book, req.body);
    res.json(book);
});

app.delete("/books/:id", (req: Request, res: Response) => {
    books = books.filter(b => b.id != Number(req.params.id));
    res.json({ message: "Buku dihapus" });
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
})