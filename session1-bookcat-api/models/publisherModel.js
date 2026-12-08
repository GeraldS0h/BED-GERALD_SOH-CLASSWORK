const sql = require('mssql');
const dbConfig = require('../dbConfig');

async function getAllPublishers() {
    let connection;

    try {
        connection = await sql.connect(dbConfig);

        const result = await connection.request()
            .query('SELECT * FROM Publisher');

        return result.recordset;

    } finally {
        if (connection) await connection.close();
    }
}

async function getPublisherById(id) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);

        const result = await connection.request()
            .input('id', sql.Int, id)
            .query('SELECT * FROM Publisher WHERE PublisherID = @id');

        if (result.recordset.length === 0) {
            return null;
        }

        return result.recordset[0];

    } finally {
        if (connection) await connection.close();
    }
}

async function createPublisher(id, name) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);
        const request = connection.request();

        request.input('id', sql.Int, id);
        request.input('name', sql.VarChar, name);

        const result = await request.query(
            'INSERT INTO Publisher (PublisherID, Name) OUTPUT INSERTED.* VALUES (@id, @name)'
        );

        return result.recordset[0];

    } finally {
        if (connection) await connection.close();
    }
}

async function updatePublisher(id, name) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);
        const request = connection.request();

        request.input('id', sql.Int, id);
        request.input('name', sql.VarChar, name);

        const result = await request.query(
            'UPDATE Publisher SET Name = @name OUTPUT INSERTED.* WHERE PublisherID = @id'
        );

        if (result.rowsAffected[0] === 0) {
            return null;
        }

        return result.recordset[0];

    } finally {
        if (connection) await connection.close();
    }
}

async function deletePublisher(id) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);
        const request = connection.request();

        request.input('id', sql.Int, id);

        const result = await request.query(
            'DELETE FROM Publisher WHERE PublisherID = @id'
        );

        return result.rowsAffected[0] > 0;

    } finally {
        if (connection) await connection.close();
    }
}

module.exports = {
    getAllPublishers,
    getPublisherById,
    createPublisher,
    updatePublisher,
    deletePublisher
};