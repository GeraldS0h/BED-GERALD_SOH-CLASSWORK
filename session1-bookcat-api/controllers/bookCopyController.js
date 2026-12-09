const bookCopyModel = require('../models/bookCopyModel');
const bookModel = require('../models/bookModel');

const Joi = require('joi');
const copySchema = Joi.object({
    isbn: Joi.string().length(10).required(),
    copyNo: Joi.number().integer().min(1).required()
});

const addCopySchema = Joi.object({
    isbn: Joi.string().length(10).required(),
    copyNo: Joi.number().integer().min(1).max(255).required(),
    rentalRate: Joi.number().min(2.5).required()
});

async function getCopy(req, res) {
    try {
        const copy = await bookCopyModel.getCopy(
            req.params.isbn,
            req.params.copyNo
        );

        if (copy === null) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(200).json(copy);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}
async function updateRate(req, res) {
    try {
        const copy = await bookCopyModel.updateRate(
            req.params.isbn,
            req.params.copyNo,
            req.body.rentalRate
        );

        if (copy === null) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(200).json(copy);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}
async function deleteCopy(req, res) {
    try {
        const deleted = await bookCopyModel.deleteCopy(
            req.params.isbn,
            req.params.copyNo
        );

        if (deleted === false) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(204).send();

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

async function rentCopy(req, res) {
    const { error, value } = copySchema.validate(req.params);

    if (error)
        return res.status(400).json({ error: error.details[0].message });

    const isbn = value.isbn;
    const copyNo = value.copyNo;

    try {
        const available = await bookCopyModel.checkAvailable(isbn, copyNo);

        if (available === null)
            return res.status(404).json({ error: 'Not found' });

        if (available === false)
            return res.status(409).json({ error: 'Copy is already rented' });

        await bookCopyModel.markRented(isbn, copyNo);

        res.status(200).json({
            ISBN: isbn,
            copyNo: copyNo,
            Status: 'M'
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
}
async function returnCopy(req, res) {
    const { error, value } = copySchema.validate(req.params);

    if (error)
        return res.status(400).json({ error: error.details[0].message });

    try {
        const available = await bookCopyModel.checkAvailable(
            value.isbn, value.copyNo
        );

        if (available === null)
            return res.status(404).json({ error: 'Not found' });

        if (available === true)
            return res.status(409).json({ error: 'Copy is not rented' });

        await bookCopyModel.markReturned(value.isbn, value.copyNo);

        res.status(200).json({
            ISBN: value.isbn,
            copyNo: value.copyNo,
            Status: 'D'
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
}

async function createCopy(req, res) {
    const { error, value } = addCopySchema.validate({
        isbn: req.params.isbn,
        copyNo: req.body.copyNo,
        rentalRate: req.body.rentalRate
    });

    if (error) {
        return res.status(400).json({
            error: error.details[0].message
        });
    }

    try {
        const { isbn, copyNo, rentalRate } = value;

        const book = await bookModel.getBookByIsbn(isbn);

        if (book === null) {
            return res.status(404).json({ error: 'Not found' });
        }

        const existingCopy = await bookCopyModel.getCopy(isbn, copyNo);

        if (existingCopy !== null) {
            return res.status(409).json({
                error: 'Copy already exists'
            });
        }

        // Temporary response for testing
        const newCopy = await bookCopyModel.addCopy(
            isbn,
            copyNo,
            rentalRate
        );

        res.status(201).json(newCopy);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
}

module.exports = {
    getCopy,
    updateRate,
    deleteCopy,
    rentCopy,
    returnCopy,
    createCopy
};