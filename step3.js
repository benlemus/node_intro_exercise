const { default: axios } = require("axios");
const fs = require("fs");
const path = require("path");

const all_argvs = process.argv.slice(2);
const argv = process.argv[2];

if (argv == "--out") {
  const argvs = getArgvs();
  if (process.argv[4].includes(".txt")) {
    catWrite(argvs);
  } else if (process.argv[4].includes("http")) {
    webCatWrite(argvs);
  }
} else if (argv != "--out" && all_argvs.length > 1) {
  handleMultiple();
} else {
  if (argv.includes(".txt")) {
    cat(argv);
  } else if (argv.includes("http")) {
    webCat(argv);
  }
}

async function cat(a) {
  const data = await readFile(a);
  if (data) console.log(data);
}

async function webCat(a) {
  const data = await getURLData(a);
  if (data) console.log(data);
}

async function catWrite(argvs) {
  const { path, filename } = argvs;
  const data = await readFile(filename);

  await writeFile(path, data);
}

async function webCatWrite(argvs) {
  const { path, filename } = argvs;
  const data = await getURLData(filename);

  await writeFile(path, data);
}

async function readFile(file) {
  try {
    const data = fs.readFileSync(file, "utf8");
    return data;
  } catch (e) {
    console.log(`Error trying to read file: ${e}`);
  }
}

async function writeFile(path, data) {
  try {
    wrote = fs.writeFileSync(path, data, "utf8");

    console.log(
      `no output, but ${path} contains contents of ${process.argv[4]}`
    );
  } catch (e) {
    console.log(`Error trying to write to file: ${e}`);
  }
}

async function getURLData(url) {
  try {
    const res = await axios.get(url);
    return res.data;
  } catch (e) {
    console.log(`Error getting ${url}: ${e.message}`);
  }
}

function handleMultiple() {
  all_argvs.forEach((a) => {
    if (a.includes(".txt")) {
      cat(a);
    } else if (a.includes("http")) {
      webCat(a);
    }
  });
}

function getArgvs() {
  return {
    path: process.argv[3],
    filename: process.argv[4],
  };
}
