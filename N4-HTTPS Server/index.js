// Name: MARIGMEN, MARIPHIL A.
// Section: IV-BSIT-C
// Activity: N4

const http = require("http");

const server = http.createServer((req, res) => {

    if (req.url === "/") {

        res.writeHead(200, { "Content-Type": "text/html" });

        res.end(`
            <html>
            <head>
                <title>Home</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        text-align: center;
                        background-color: #f4f4f4;
                        padding: 50px;
                    }
                    .container {
                        background: white;
                        padding: 20px;
                        border-radius: 10px;
                        width: 60%;
                        margin: auto;
                        box-shadow: 0px 0px 10px gray;
                    }
                    h1 {
                        color: #0077cc;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <h1>Welcome to My Home Page</h1>
                    <h2>Mariphil A. Marigmen</h2>
                    <p>IV-BSIT-C</p>
                </div>
            </body>
            </html>
        `);

    } else if (req.url === "/about") {

        res.writeHead(200, { "Content-Type": "text/html" });

        res.end(`
            <html>
            <head>
                <title>About Me</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        text-align: center;
                        background-color: #eef7ff;
                        padding: 50px;
                    }
                    .container {
                        background: white;
                        padding: 20px;
                        border-radius: 10px;
                        width: 60%;
                        margin: auto;
                        box-shadow: 0px 0px 10px gray;
                    }
                    h1 {
                        color: #28a745;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <h1>About Me</h1>
                    <p>
                        I am Mariphil A. Marigmen, a fourth-year BSIT student
                        currently studying at Pangasinan State University.
                    </p>
                </div>
            </body>
            </html>
        `);

    } else if (req.url === "/contact") {

        res.writeHead(200, { "Content-Type": "text/html" });

        res.end(`
            <html>
            <head>
                <title>Contact Information</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        text-align: center;
                        background-color: #fff8e1;
                        padding: 50px;
                    }
                    .container {
                        background: white;
                        padding: 20px;
                        border-radius: 10px;
                        width: 60%;
                        margin: auto;
                        box-shadow: 0px 0px 10px gray;
                    }
                    h1 {
                        color: #ff9800;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <h1>Contact Information</h1>
                    <p>Email: mariphilmarigmen11@gmail.com</p>
                    <p>Contact Number: 09507666162</p>
                </div>
            </body>
            </html>
        `);

    } else {

        res.writeHead(404, { "Content-Type": "text/html" });

        res.end(`
            <html>
            <head>
                <title>404 Error</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        text-align: center;
                        background-color: #ffe6e6;
                        padding: 50px;
                    }
                    h1 {
                        color: red;
                    }
                </style>
            </head>
            <body>
                <h1>404 - Page Not Found</h1>
                <p>The page you requested does not exist.</p>
            </body>
            </html>
        `);
    }

});

server.listen(8000, () => {
    console.log("Server running on http://localhost:8000");
});