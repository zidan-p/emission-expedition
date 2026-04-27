const { existsSync } = require("fs");
const {promisify} = require('util');
const {exec} = require('child_process');
const commandExists = require("command-exists").sync;
const execAsync = promisify(exec);
const { mkdir } = require('fs/promises');
const path = require("path");

class Archiver {

  constructor(outputFile){
    this.outputFile = outputFile;
    this.inCludedDir = [];
    this.excludedDir = [];
  }

  /**
   * 
   * @param  {...string} str
   * @returns { void } 
   */
  addExcludedDir(...str){ this.excludedDir.push(str);}

    /**
   * 
   * @param  {...string} str
   * @returns { void } 
   */
  addInCludedDir(...str){this.inCludedDir.push(str)}

  /**  @throws {Error} should be implemented*/
  generateExecutableCommand(){
    throw new Error("please extend this class first for concret tools implementation ")
  }

  /** @throws {Error} should be implemented */
  isAvailableInThisDevice(){}

}

class ZipArchiver extends Archiver {
  generateExecutableCommand(){

    const included = this.inCludedDir.join(" ");
    const excluded = this.excluded.join(" ");

    return `zip -r "${this.outputFile}" ${included} -x ${excluded}`;

  }

  isAvailableInThisDevice(){
    return commandExists("zip")
  }
}

class TarAchiver extends Archiver {
  generateExecutableCommand(){

    const included = this.inCludedDir.join(" ");
    let excluded = "";
    this.excludedDir.forEach(ex => `--exclude="${ex}"`);


    // return `tar -a -c -z -f "${this.outputFile}" ${included}  ${excluded}`;
    return `tar -a -cf "${this.outputFile}" ${included}  ${excluded}`;

  }

  isAvailableInThisDevice(){
    return commandExists("tar")
  }
}


/**
 * ```
 * - Project Output
 * --- previous day dir
 * --- another previous day dir
 * --- current dir
 * ```
 */
class FileGenerator {

  day = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

  /**
   * 
   * @param {string} projectTargetOutput 
   */
  constructor(projectTargetOutput){
    this.projectTargetOutput = projectTargetOutput;
  }

  generateFileDateStamp(){
    const today = new Date();
    // return  `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()} [${this.day[today.getDay()]}]`; 
    return  `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`; 
  }

  getOutPutPath(...includedDirName){
    // const initialFileName = `${this.getCurrentDir()}(${includedDirName.join(", ")})`;
    const initialFileName = `fixransomware-v4-server-${this.generateFileDateStamp()}-(${includedDirName.join(", ")})`;

    // const initialOutput = `${this.projectTargetOutput}/${this.getCurrentDir()}/${initialFileName}`;
    const initialOutput = `${this.projectTargetOutput}/${initialFileName}`;

    if(!existsSync(initialOutput + ".zip")) return initialOutput + ".zip";
    
    let tempOutput = "";
    let index = 1;
    do {
      tempOutput = initialOutput + "_" + index;
      index++; 
    }while(existsSync(tempOutput + ".zip"));

    return tempOutput + ".zip"
      
  }

}


class TargetDir {

  /**
   * 
   * @param {string} targetDir 
   * @param {string} excludedDir 
   */
  constructor(targetDir, excludedDir){
    this.targetDir = targetDir;
    this.excludedDir = excludedDir;
  }

  getTargetDir(){return this.targetDir}
  getExcludedDir(){return this.excludedDir}


}


class ZipBuilder{

  OUTDIR = "zip";

  
  /**
   * 
   * @param {string[]} targetContent list of directory name to be included in the zip file
   */
  constructor(targetContent){
    this.targetContent = targetContent;
    this.availableDirectory = {
      dist : new TargetDir("dist"), 
      public: new TargetDir("public", "public/uploads"),
      src: new TargetDir("src"),
      resource: new  TargetDir("resource"),
      scrips: new TargetDir("script"),
      node_modules: new TargetDir("node_modules")
    }
  }

  /**
   * Main Programm
   */
  async main(){
    const os =  this.getOs();
    console.log("os\t\t: " + os);

    const targetDirectory = this.getTargetDirectory();
    const bundleDirectory = this.getBundleIncludedDirector(targetDirectory);
    console.log("dirs\t\t: " + targetDirectory.join(", "))


    const fileGenerator = new FileGenerator(this.OUTDIR);
    // await fileGenerator.createCurrentDirIfNotExists();
    const outputFile = fileGenerator.getOutPutPath(targetDirectory);
    console.log("output\t\t: " + path.resolve(outputFile));

    const archiver = this.buildAvailableArchiver(outputFile);

    bundleDirectory.forEach(bundle => {
      archiver.addInCludedDir(bundle.getTargetDir());
      if(bundle.getExcludedDir())
         archiver.addExcludedDir(bundle.getExcludedDir());
    });

    const command = archiver.generateExecutableCommand();
    console.log("executing command : " + command)
    await execAsync(command, {maxBuffer: 1024 * 500 * 1000});
    console.log("done......")

    return path.resolve(outputFile)
  }

  /**
   * 
   * @param {string} outputFile 
   * @returns {Archiver}
   */
  buildAvailableArchiver(outputFile){
    if(commandExists("zip")) return new ZipArchiver(outputFile);
    if(commandExists("tar")) return new TarAchiver(outputFile);

    throw new Error("Archiver command not exists");
  }

  /**
   * 
   * @param {string[]} args 
   * @returns {TargetDir[]}
   */
  getBundleIncludedDirector(args){
    const included = [];
    args.forEach(args => {
      const data = this.availableDirectory[args];
      if(data) included.push(data);
    });

    return included
  }

  getTargetDirectory(){
    return this.targetContent;
  }

  getOs(){
    const os = process.platform;
    return os;
  }


}

module.exports = {
  ZipBuilder
}

