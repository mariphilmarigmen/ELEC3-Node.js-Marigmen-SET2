// Name: MARIGMEN, MARIPHIL A.
// Section: IV-BSIT-C
// Activity: N5

const http = require("http");

let students = [
    { id: 1, name: "Mariphil Marigmen" },
    { id: 2, name: "Mary Jane Mamaril" },
    { id: 3, name: "Mariella Ovido" }
];

const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "application/json");

    // GET ALL
    if (req.method === "GET" && req.url === "/api/students") {

        res.writeHead(200);

        return res.end(JSON.stringify(students));
    }

    // GET BY ID
    if (req.method === "GET" && req.url.startsWith("/api/students/")) {

        const id = parseInt(req.url.split("/")[3]);

        const student = students.find(s => s.id === id);

        if (!student) {

            res.writeHead(404);

            return res.end(JSON.stringify({
                message: "Student not found"
            }));
        }

        res.writeHead(200);

        return res.end(JSON.stringify(student));
    }

    // POST
    if (req.method === "POST" && req.url === "/api/students") {

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            try {

                if (!body) {

                    res.writeHead(400);

                    return res.end(JSON.stringify({
                        message: "Request body is required"
                    }));
                }

                const newStudent = JSON.parse(body);

                students.push(newStudent);

                res.writeHead(201);

                res.end(JSON.stringify(newStudent));

            } catch (error) {

                res.writeHead(400);

                res.end(JSON.stringify({
                    message: "Invalid JSON format"
                }));
            }

        });

        return;
    }

    // PUT
    if (req.method === "PUT" && req.url.startsWith("/api/students/")) {

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            try {

                const id = parseInt(req.url.split("/")[3]);

                const index = students.findIndex(
                    s => s.id === id
                );

                if (index === -1) {

                    res.writeHead(404);

                    return res.end(JSON.stringify({
                        message: "Student not found"
                    }));
                }

                const updatedStudent = JSON.parse(body);

                students[index] = updatedStudent;

                res.writeHead(200);

                res.end(JSON.stringify(updatedStudent));

            } catch (error) {

                res.writeHead(400);

                res.end(JSON.stringify({
                    message: "Invalid JSON format"
                }));
            }

        });

        return;
    }

    // DELETE
    if (
        req.method === "DELETE" &&
        req.url.startsWith("/api/students/")
    ) {

        const id = parseInt(req.url.split("/")[3]);

        const student = students.find(
            s => s.id === id
        );

        if (!student) {

            res.writeHead(404);

            return res.end(JSON.stringify({
                message: "Student not found"
            }));
        }

        students = students.filter(
            student => student.id !== id
        );

        res.writeHead(200);

        return res.end(JSON.stringify({
            message: "Student deleted successfully"
        }));
    }

    // DEFAULT
    res.writeHead(404);

    res.end(JSON.stringify({
        message: "Endpoint not found"
    }));

});

server.listen(8000, () => {
    console.log("API running on port 8000");
});