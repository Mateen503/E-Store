const express = require("express");
const pool = require('../shared/pool');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const user = express.Router();

user.post('/signup', async (req, res) => {
    const { firstName, lastName, address, city, state, pin, email, password} = req.body;

    try {
        const [existingUser] = await pool.query('select count(*) as count from users where email = ?',[email] );
        if (existingUser[0].count > 0) {
            return res.status(200).send({'message': 'Email already exists'});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await pool.query (
            'insert into users (firstname, lastname, address, city, state, pin, email, password) values (?, ?, ?, ?, ?, ?, ?, ?)',
            [firstName, lastName, address, city, state, pin, email, hashedPassword]
        );
        res.status(201).send({'message': 'User created successfully'});


    } catch (error) {
        console.log("Signup Error",error);
        res.
        status(500)
        .send({
            error: error.code || 'Internal_server_error',
        message: error.message || 'Internal Server Error',});
    }
});

user.post('/login', async (req, res) => {
    const {email, password} = req.body;

    try {
        const [users] = await pool.query('select * from users where email = ?', [email]);

        if (users.length === 0) {
            return res.status(401).send({'message': 'User not found'});
        }
        const user = users[0];
        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.status(401).send({'message': 'Invalid password'});
        }
        const token = jwt.sign({ id: user.id, email: user.email},"estore-secret-key",{expiresIn: '1h'});
        res.status(200).send({'message': 'Login successful', 'token': token,expireInSeconds: 3600,
            'user': {
                firstName: user.firstname,
                lastName: user.lastname,
                email: user.email,
                address: user.address,
                city: user.city,
                state: user.state,
                pin: user.pin,
                
            }
        });
    } catch (err){
        console.log('login error', err);
        res.status(500).send({
            error: err.code || 'Internal_server_error',
            message: err.message || 'Internal Server Error',
        });
    }
});

module.exports = user;
