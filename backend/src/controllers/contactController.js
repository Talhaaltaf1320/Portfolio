import { validationResult } from "express-validator";
import Contact from "../models/Contact.js";

export async function submitContact(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });

  const doc = await Contact.create(req.body);
  res.status(201).json({ message: "Contact submitted", data: doc });
}

export async function getContacts(_req, res) {
  const docs = await Contact.find().sort({ createdAt: -1 });
  res.json(docs);
}
