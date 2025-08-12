const express = require("express");
 
const app = express();

app.get("/", (req, res)=> {
    console.log("Whoa! Express is running!");
    res.send(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8"> <!-- Set UTF-8 encoding -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UTF-8 Example</title>
</head>
<body>
    <h1>UTF-8 Test</h1>
    <p>English: Hello</p>
    <p>Nepali: नमस्ते</p>
    <p>Japanese: こんにちは</p>
    <p>Emoji: 🌍🚀✨</p>

    <script>
        const text = "Hello, नमस्ते, こんにちは, 🌍";
        const utf8Bytes = new TextEncoder().encode(text); // Encode to UTF-8 bytes
        const decodedText = new TextDecoder("utf-8").decode(utf8Bytes); // Decode back
        console.log(decodedText); // Logs the text properly
    </script>
</body>
</html>
`);
});

app.listen(3000, () => {
    console.log("express app is running on port 3000");
});