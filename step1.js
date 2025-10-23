const fs = require("fs");

const file = process.argv[2];
if (file) cat();

function cat() {
  try {
    fs.readFile(file, "utf8", function (err, data) {
      if (err) {
        console.error(`Error reading ${file}: ${err}`);
        process.exit(1);
      }
      console.log(data);
    });
  } catch (e) {
    `Error trying to read file: ${e}`;
  }
}
