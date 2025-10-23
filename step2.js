const { default: axios } = require("axios");
const fs = require("fs");

const argv = process.argv[2];

if (argv) {
  if (argv.includes(".txt")) {
    cat();
  } else if (argv.includes("http")) {
    webCat();
  }
}

function cat() {
  try {
    fs.readFile(argv, "utf8", function (err, data) {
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

async function webCat() {
  try {
    const res = await axios.get(argv);
    console.log(res.data);
  } catch (e) {
    console.log(`Error getting ${argv}: ${e.message}`);
  }
}
