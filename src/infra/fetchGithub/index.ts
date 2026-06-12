import fs from "fs";
import path from "path";
import git from "isomorphic-git";
import http from 'isomorphic-git';


export const fetchGithub = (githubUrl:string)=>{
    try{
        const targetDirectory=path.join(process.cwd(),"Repos");
        console.log(`starting repo clone at ${targetDirectory}`);
    }
    catch(err){
        throw new Error(`error occured: ${err}`);
    }
}