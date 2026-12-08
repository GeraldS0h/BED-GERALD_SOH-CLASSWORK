const publisherModel = require('../models/publisherModel');

async function getAllPublishers(req, res) {
    try {
        const publishers = await publisherModel.getAllPublishers();

        res.status(200).json(publishers);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function getPublisherById(req, res) {
    try {
        const publisher = await publisherModel.getPublisherById(req.params.id);

        if (publisher === null) {
            return res.status(404).json({ error: 'Publisher not found' });
        }

        res.status(200).json(publisher);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function createPublisher(req, res) {
    try {
        const { id, name } = req.body;

        const publisher = await publisherModel.createPublisher(id, name);

        res.status(201).json(publisher);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

async function updatePublisher(req, res) {
    const publisherId = parseInt(req.params.id);

    if (isNaN(publisherId)) {
        return res.status(400).json({ error: 'Invalid publisher id' });
    }

    try {
        const publisher = await publisherModel.updatePublisher(
            publisherId,
            req.body.name
        );

        if (publisher === null) {
            return res.status(404).json({ error: 'Publisher not found' });
        }

        res.status(200).json(publisher);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

async function deletePublisher(req, res) {
    const publisherId = parseInt(req.params.id);

    if (isNaN(publisherId)) {
        return res.status(400).json({ error: 'Invalid publisher id' });
    }

    try {
        const deleted = await publisherModel.deletePublisher(publisherId);

        if (deleted === false) {
            return res.status(404).json({ error: 'Publisher not found' });
        }

        res.status(204).send();

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

module.exports = {
    getAllPublishers,
    getPublisherById,
    createPublisher,
    updatePublisher,
    deletePublisher
};