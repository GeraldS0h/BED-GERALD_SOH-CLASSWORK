const authorModel = require('../models/authorModel');

async function getAllAuthors(req, res) {
    try {
        const authors = await authorModel.getAllAuthors();

        res.status(200).json(authors);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function getAuthorById(req, res) {
    try {
        const author = await authorModel.getAuthorById(req.params.id);

        if (author === null) {
            return res.status(404).json({ error: 'Author not found' });
        }

        res.status(200).json(author);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function createAuthor(req, res) {
    try {
        const { id, name } = req.body;

        const author = await authorModel.createAuthor(id, name);

        res.status(201).json(author);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

async function updateAuthor(req, res) {
    const authorId = parseInt(req.params.id);

    if (isNaN(authorId)) {
        return res.status(400).json({ error: 'Invalid author id' });
    }

    try {
        const author = await authorModel.updateAuthor(
            authorId,
            req.body.name
        );

        if (author === null) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(200).json(author);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

async function deleteAuthor(req, res) {
    const authorId = parseInt(req.params.id);

    if (isNaN(authorId)) {
        return res.status(400).json({ error: 'Invalid author id' });
    }

    try {
        const deleted = await authorModel.deleteAuthor(authorId);

        if (deleted === false) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(204).send();

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

module.exports = {
    getAllAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor
};