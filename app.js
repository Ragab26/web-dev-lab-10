require('dotenv').config();
const Book = require('./models/Book');
const { isValidObjectId } = require('mongoose');
const express = require('express');
const app = express();
const connectDB = require('./db');

app.use(express.json());

const wrap = fn => (req, res, next) => fn(req, res, next).catch(next);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.get('/books', wrap(async (req, res) => {
    res.json(await Book.find());
}));

app.get('/books/:id', wrap(async (req, res) => {
    const book = isValidObjectId(req.params.id) && await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
}));

app.post('/books', wrap(async (req, res) => {
    const { title, author } = req.body || {};
    if (!title || !author) {
        return res.status(400).json({ message: 'Title and author are required' });
    }
    res.status(201).json(await Book.create({ title, author }));
}));

app.delete('/books/:id', wrap(async (req, res) => {
    const book = isValidObjectId(req.params.id) && await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json({ message: 'Book deleted' });
}));

module.exports = app;