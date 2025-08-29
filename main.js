// main.js - Main file for the Bajra Technologies REST API

// Import the express library to create and manage the server
const express = require('express');
// Import the body-parser middleware to handle JSON request bodies
const bodyParser = require('body-parser');

// Create an instance of an Express application
const app = express();
// Define the port the server will listen on. Use the environment's port or 3000 as a default.
const port = process.env.PORT || 3000;

// Use bodyParser middleware to parse incoming JSON requests
app.use(bodyParser.json());

// Define a POST route at the '/bfhl' endpoint
app.post('/bfhl', (req, res) => {
    try {
        // Extract the 'data' array from the request body
        const data = req.body.data;

        // --- User Information ---
        // These values are hardcoded as per the example.
        // In a real-world application, this data would come from a database or user session.
        const fullName = "jaswanth_reddy_yerragudi";
        const dob = "29082003"; // DDMMYYYY format
        const userId = `${fullName}_${dob}`;
        const email = "jy9935@srmist.edu.in";
        const rollNumber = "RA2111003011048";

        // --- Data Processing ---
        // Initialize arrays to hold the categorized data
        const oddNumbers = [];
        const evenNumbers = [];
        const alphabets = [];
        const specialCharacters = [];
        let sum = 0;
        let alphabetString = "";

        // Loop through each item in the input 'data' array
        data.forEach(item => {
            // Check if the item is a number (or a string that can be converted to a number)
            if (!isNaN(item)) {
                const number = parseInt(item, 10);
                sum += number; // Add to the total sum
                if (number % 2 === 0) {
                    evenNumbers.push(item); // It's an even number
                } else {
                    oddNumbers.push(item); // It's an odd number
                }
            } 
            // Check if the item is a string that contains only alphabetic characters
            else if (/^[a-zA-Z]+$/.test(item)) {
                alphabets.push(item.toUpperCase()); // Convert to uppercase and add to alphabets array
                alphabetString += item; // Add to the string for concatenation logic
            } 
            // If it's not a number or an alphabet, it's a special character
            else {
                specialCharacters.push(item);
            }
        });

        // --- Concatenation Logic ---
        // Reverse the string of alphabets
        const reversedAlphabets = alphabetString.split('').reverse().join('');
        let concatString = '';
        // Loop through the reversed string to create the alternating caps string
        for (let i = 0; i < reversedAlphabets.length; i++) {
            if (i % 2 === 0) {
                // For even indices, convert the character to uppercase
                concatString += reversedAlphabets[i].toUpperCase();
            } else {
                // For odd indices, convert the character to lowercase
                concatString += reversedAlphabets[i].toLowerCase();
            }
        }
        
        // --- Response Object ---
        // Assemble the final JSON response object
        const response = {
            is_success: true,
            user_id: userId,
            email: email,
            roll_number: rollNumber,
            odd_numbers: oddNumbers,
            even_numbers: evenNumbers,
            alphabets: alphabets,
            special_characters: specialCharacters,
            sum: sum.toString(), // Convert sum to a string as per the example
            concat_string: concatString
        };

        // Send the successful response with a 200 status code
        res.status(200).json(response);

    } catch (error) {
        // --- Error Handling ---
        // If any error occurs during the process, log it to the console
        console.error("Error processing request:", error);
        // Send a response with a 500 Internal Server Error status code
        res.status(500).json({
            is_success: false,
            error_message: error.message
        });
    }
});

// Start the server and listen for incoming connections on the specified port
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
