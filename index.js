const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;

        if (!data || !Array.isArray(data)) {
            return res.status(400).json({ is_success: false, error: 'Invalid input: "data" must be an array' });
        }

        const odd_numbers = [];
        const even_numbers = [];
        const alphabets = [];

        data.forEach(item => {
            // Check for single alphabet character
            if (typeof item === 'string' && /^[a-zA-Z]$/.test(item)) {
                alphabets.push(item.toUpperCase());
            } else if (!isNaN(item) && Number.isInteger(Number(item))) {
                // Handle numbers (string or number type)
                const num = Number(item);
                if (num % 2 === 0) {
                    even_numbers.push(num);
                } else {
                    odd_numbers.push(num);
                }
            }
        });

        const response = {
            is_success: true,
            user_id: "john_doe_17091999",
            email: "john@xyz.com",
            roll_number: "ABCD123",
            odd_numbers,
            even_numbers,
            alphabets,
        };

        res.status(200).json(response);

    } catch (error) {
        res.status(500).json({ is_success: false, error: 'An unexpected error occurred' });
    }
});

app.get('/', (req, res) => {
    res.send('Server is running. Use POST /bfhl for your requests.');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});