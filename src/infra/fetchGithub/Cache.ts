import fs from "fs";

export const existInCache = async (repoUrl: string):Promise<boolean> => {
    try{
        if(directoryExists)
    }
    catch(err){
        console.log(`error occured: ${err}`);
    }
}

async function directoryExists(dirPath:string):Promise<boolean>{
    try{
        const stats=await fs.promises.stat(dirPath);
        return stats.isDirectory();
    }
    catch(err){
        console.log(`error occured: ${err}`);
        return false;
    }
}