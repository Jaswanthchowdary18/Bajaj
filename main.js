
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.json());
app.post('/bfhl', (req, res) => {
    try {
        const data = req.body.data;
        const fullName = "jaswanth_reddy_yerragudi";
        const dob = "29082003"; // DDMMYYYY format
        const userId = `${fullName}_${dob}`;
        const email = "jy9935@srmist.edu.in";
        const rollNumber = "RA2111003011048";

        
        const oddNumbers = [];
        const evenNumbers = [];
        const alphabets = [];
        const specialCharacters = [];
        let sum = 0;
        let alphabetString = "";

        data.forEach(item => {
            
            if (!isNaN(item)) {
                const number = parseInt(item, 10);
                sum += number; 
                if (number % 2 === 0) {
                    evenNumbers.push(item); 
                } else {
                    oddNumbers.push(item); 
                }
            } 
            
            else if (/^[a-zA-Z]+$/.test(item)) {
                alphabets.push(item.toUpperCase()); 
                alphabetString += item; 
            } 
            
            else {
                specialCharacters.push(item);
            }
        });

        const reversedAlphabets = alphabetString.split('').reverse().join('');
        let concatString = '';
        
        for (let i = 0; i < reversedAlphabets.length; i++) {
            if (i % 2 === 0) {
                
                concatString += reversedAlphabets[i].toUpperCase();
            } else {
               
                concatString += reversedAlphabets[i].toLowerCase();
            }
        }
        const response = {
            is_success: true,
            user_id: userId,
            email: email,
            roll_number: rollNumber,
            odd_numbers: oddNumbers,
            even_numbers: evenNumbers,
            alphabets: alphabets,
            special_characters: specialCharacters,
            sum: sum.toString(), 
            concat_string: concatString
        };

        res.status(200).json(response);

    } catch (error) {
        console.error("Error processing request:", error);
        res.status(500).json({
            is_success: false,
            error_message: error.message
        });
    }
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
