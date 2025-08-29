const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;

        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                message: "Invalid input: 'data' must be an array."
            });
        }

        const odd_numbers = [];
        const even_numbers = [];
        const alphabets = [];
        const special_characters = [];
        let sum = 0;
        let alpha_chars_for_concat = "";

        data.forEach(item => {
            if (!isNaN(item) && item.trim() !== '') {
                const num = parseInt(item, 10);
                sum += num;
                if (num % 2 === 0) {
                    even_numbers.push(item.toString());
                } else {
                    odd_numbers.push(item.toString());
                }
            } else if (typeof item === 'string' && /^[a-zA-Z]+$/.test(item)) {
                alphabets.push(item.toUpperCase());
                alpha_chars_for_concat += item;
            } else {
                special_characters.push(item);
            }
        });

        const reversed_alpha = alpha_chars_for_concat.split('').reverse().join('');
        let concat_string = "";
        for (let i = 0; i < reversed_alpha.length; i++) {
            concat_string += (i % 2 === 0) ? reversed_alpha[i].toUpperCase() : reversed_alpha[i].toLowerCase();
        }

        const response = {
            is_success: true,
            user_id: "suranshu_singh_27012005",
            email: "suranshu.singh2022@vitstudent.ac.in",
            roll_number: "22bce1929",
            odd_numbers,
            even_numbers,
            alphabets,
            special_characters,
            sum: sum.toString(),
            concat_string
        };

        res.status(200).json(response);

    } catch (error) {
        res.status(500).json({
            is_success: false,
            message: error.message
        });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
