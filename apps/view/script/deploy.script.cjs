const { existsSync } = require("fs");
const {promisify} = require('util');
const {exec} = require('child_process');
const commandExists = require("command-exists").sync;
const execAsync = promisify(exec);
const { mkdir } = require('fs/promises');
const { ZipBuilder } = require("./zipper.cjs");
const { colours } = require("./color.cjs");
const path = require("path");
const { config } = require("dotenv");
const readline = require('readline');

if(String(process.env.NODE_ENV).toLowerCase() === "production"){
  config({path: path.resolve(__dirname, "../.env.production")}); 
}
if(String(process.env.NODE_ENV).toLowerCase() === "staging"){
  config({path: path.resolve(__dirname, "../.env.staging")}); 
}
else {
  config({path: path.resolve(__dirname, "../.env")});
}


const TARGET_REMOTE_DIRECTORY = process.env.TARGET_REMOTE_DIRECTORY;
const TARGET_REMOTE_ADDRESS = process.env.TARGET_REMOTE_ADDRESS;
const TARGET_REMOTE_USER = process.env.TARGET_REMOTE_USER;

// ## WARNING ##
// this script is for environtmetn specific (fixransomware VPS)
// please create another script if this is not your environtment
async function main(){
  console.log(colours.fg.yellow,"## WARNING ##")
  console.log("- this script is for environtmetn specific (fixransomware VPS).")
  console.log("- please create another script if this is not your environtment.")
  console.log("- don't forget to obtain the ssh private key.")

  console.log(colours.fg.green);
  console.log("building project...")
  await execAsync(`rm -rf dist`);
  await execAsync(`npm run build:stg`);


  console.log(colours.fg.green);
  console.log("zipping file...")
  // only contain dist
  const zipBuilder = new ZipBuilder(["dist"]); 
  const resultZip = await zipBuilder.main();
  const resultFileName = path.basename(resultZip);

  console.log(colours.fg.green);
  console.log("copying file through SCP...")
  await execAsync(`scp ${resultZip} ${TARGET_REMOTE_USER}@${TARGET_REMOTE_ADDRESS}:/${TARGET_REMOTE_DIRECTORY}/zip`);

  console.log(colours.fg.green);
  console.log("change current file");
  await execAsync(
    `ssh ${TARGET_REMOTE_USER}@${TARGET_REMOTE_ADDRESS} ` + 
    `"cd ${TARGET_REMOTE_DIRECTORY} && rm -rf dist && unzip './zip/${resultFileName}' && exit"`
  );
  

  console.log(colours.fg.green,"🎉done🎉");

  console.log(colours.fg.white);
}


if(String(process.env.NODE_ENV).toLowerCase() === "production"){
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  rl.question('Are you sure you want to proceed, this is PRODUCTION environtment? (y/n): ', (answer) => {
    if (answer.toLowerCase() === 'y') {
      const generatedString = generateRandomStringCustom(5);
      rl.question("i am not sure, please type "+generatedString+" to confirm: ", (input) => {
        if (input === generatedString) {
          console.log('Proceeding...');
          main(); // the main programm...
        }
        else {
          console.log('Operation canceled.');
        }
        rl.close();
      })
    } else {
      console.log('Operation canceled.');
    }
    rl.close();
  });

} else {
  main();
}

function generateRandomStringCustom(length) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    result += chars[randomIndex];
  }
  return result;
}