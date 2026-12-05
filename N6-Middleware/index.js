// Name: MARIGMEN, MARIPHIL A.
// Section: IV-BSIT-C
// Activity: N6

const http = require("http");

let students = [
    { id: 1, name: "Mariphil Marigmen" },
    { id: 2, name: "Mary Jane Mamaril" },
    { id: 3, name: "Mariella Ovido" }
];

// Logger Middleware
function logger(req, res, next) {
    console.log(
        `[${new Date().toLocaleString()}] ${req.method} ${req.url}`
    );

    next();
}

// JSON Header Middleware
function jsonHeader(req, res, next) {
    res.setHeader(
        "Content-Type",
        "application/json"
    );

    next();
}

// Middleware Runner
function runMiddlewares(req, res, middlewares, index = 0) {

    if (index >= middlewares.length) {
        return;
    }

    middlewares[index](
        req,
        res,
        () => runMiddlewares(
            req,
            res,
            middlewares,
            index + 1
        )
    );
}

const server = http.createServer((req, res) => {

    runMiddlewares(
        req,
        res,
        [logger, jsonHeader]
    );

    // GET ALL
    if (
        req.method === "GET" &&
        req.url === "/api/students"
    ) {

        res.writeHead(200);

        return res.end(
            JSON.stringify(students)
        );
    }

    // GET BY ID
    if (
        req.method === "GET" &&
        req.url.startsWith("/api/students/")
    ) {

        const id =
            parseInt(req.url.split("/")[3]);

        const student =
            students.find(
                s => s.id === id
            );

        if (!student) {

            res.writeHead(404);

            return res.end(JSON.stringify({
                message: "Student not found"
            }));
        }

        res.writeHead(200);

        return res.end(
            JSON.stringify(student)
        );
    }

    // POST
    if (
        req.method === "POST" &&
        req.url === "/api/students"
    ) {

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            try {

                const newStudent =
                    JSON.parse(body);

                students.push(
                    newStudent
                );

                res.writeHead(201);

                res.end(
                    JSON.stringify(newStudent)
                );

            } catch {

                res.writeHead(400);

                res.end(JSON.stringify({
                    message:
                    "Invalid JSON format"
                }));
            }

        });

        return;
    }

    // PUT
    if (
        req.method === "PUT" &&
        req.url.startsWith("/api/students/")
    ) {

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            try {

                const id =
                    parseInt(
                        req.url.split("/")[3]
                    );

                const index =
                    students.findIndex(
                        s => s.id === id
                    );

                if (index === -1) {

                    res.writeHead(404);

                    return res.end(
                        JSON.stringify({
                            message:
                            "Student not found"
                        })
                    );
                }

                const updatedStudent =
                    JSON.parse(body);

                students[index] =
                    updatedStudent;

                res.writeHead(200);

                res.end(
                    JSON.stringify(
                        updatedStudent
                    )
                );

            } catch {

                res.writeHead(400);

                res.end(JSON.stringify({
                    message:
                    "Invalid JSON format"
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

        const id =
            parseInt(
                req.url.split("/")[3]
            );

        const student =
            students.find(
                s => s.id === id
            );

        if (!student) {

            res.writeHead(404);

            return res.end(
                JSON.stringify({
                    message:
                    "Student not found"
                })
            );
        }

        students =
            students.filter(
                student =>
                    student.id !== id
            );

        res.writeHead(200);

        return res.end(
            JSON.stringify({
                message:
                "Student deleted successfully"
            })
        );
    }

    // DEFAULT
    res.writeHead(404);

    res.end(JSON.stringify({
        message: "Endpoint not found"
    }));

});

server.listen(8000, () => {
    console.log(
        "N6 Middleware API running on port 8000"
    );
});