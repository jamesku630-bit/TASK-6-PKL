import { Request, Response, NextFunction } from "express";

interface Book {
    id: number;
    title: string;
    author: string;
    year: number;
}

let books: Book[] = [];

export const getAllBooks = (req: Request, res: Response, next: NextFunction) => {
    try {
        res.status(200).json(books);
    } catch (error) {
        next(error);
    }
};

export const getBookById = (req: Request, res: Response, next: NextFunction) => {
    try {
        const book = books.find(b => b.id === Number(req.params.id));
    
    if (!book) {
        const err = new Error("Buku tidak ditemukan");
        (err as any).status = 404;
        throw err;
    }
        res.status(200).json(book);
    }catch (error) {
        next(error);
    }
};

export const createBook = (req: Request, res: Response, next: NextFunction) => {
    try{
        const book: Book = {
            id: books.length + 1, ...req.body
        };

        books.push(book);
        res.status(201).json(book);
    }catch (error) {
        next(error);
    }
};

export const updateBook = (req: Request, res: Response, next: NextFunction) => {
    try {
        const book = books.find(b => b.id === Number(req.params.id));
    
    if (!book) {
        const err = new Error("Buku tidak ditemukan");
        (err as any).status = 404;
        throw err;
    }

        Object.assign(book, req.body);
        res.status(200).json(book);
    }catch (error) {
        next(error);
    }
};

export const deleteBook = (req: Request, res: Response, next: NextFunction) => {
    try {
        const index = books.findIndex(b => b.id === Number(req.params.id));
    
    if (index === -1) {
        const err = new Error("Buku tidak ditemukan");
        (err as any).status = 404;
        throw err;
    }

        books.splice(index, 1);
        res.status(200).json({
            message: "Buku dihapus"
        });
    }catch (error) {
        next(error);
    }
};