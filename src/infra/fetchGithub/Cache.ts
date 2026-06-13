import fs from "fs";
import path from "path";
import { config } from "../../config";
import { CacheMetaData } from "../../types";

export const existInCache = async (repoUrl: string):Promise<boolean> => {
    try{
        const cacheDir=path.join(config.ROOT_PATH,config.CACHE_FOLDER_NAME);
        if(await directoryExists(cacheDir) && repoUrl in await getReposCached(cacheDir)){
            console.log(`repo already cloned in cache`)
            return true;
        }
        return false;
    }
    catch(err){
        console.log(`error occured: ${err}`);
        return false;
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

async function getReposCached(cacheDir: string):Promise<string[]>{
    try{
        const metadataPath = path.join(cacheDir,"metadata.json");
        const data=await fs.promises.readFile(metadataPath,"utf-8");
        const metaData= JSON.parse(data) as CacheMetaData;
        return metaData.repositories.map((repos)=>repos.repoUrl);
    }
    catch(err){
        console.log(`error occured1 ${err}`);
        return ["error, check logs"];
    }
}