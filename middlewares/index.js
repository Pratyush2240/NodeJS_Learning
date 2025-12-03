const fs = require("fs");

function logReqRes(filename) {
    return (req, res, next) => {
        const logLine = `${new Date().toISOString()} - ${req.method} ${req.url}\n`;
        fs.appendFile(filename, logLine, (err) => {
            if (err) console.error("Error writing log:", err);
        });
        next();
    };
}

module.exports = { logReqRes };
