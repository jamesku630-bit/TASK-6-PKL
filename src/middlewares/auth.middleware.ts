import { Request, Response, NextFunction } from "express";

export const requireAuth = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const authorization = req.headers["authorization"];

    if (authorization === "rahasia"){
        next();
    }else{
        const err = new Error("unauthorized");
        (err as any).status = 401;
        next(err);
    }
};