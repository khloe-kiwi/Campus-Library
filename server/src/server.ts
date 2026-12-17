import express, { Request, Response } from "express";
import cors from "cors";

import { Resources } from "./data/resources.js";

const app = express();
const PORT = 3000;

//middleware ni po
app.use(cors());
app.use(express.json());

//test endpoint here
app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Campus Imnida Library API is running!",
  });
});

//get all books ni here
app.get("/api/books", (req: Request, res: Response) => {
  res.status(200).json(Resources);
});

//get book by id ni here po
app.get("/api/books/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: "Invalid book ID",
    });
  }

  const resource = Resources.find((item) => item.id === id);

  if (!resource) {
    return res.status(404).json({
      message: "Book not found",
    });
  }

  return res.status(200).json(resource);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
