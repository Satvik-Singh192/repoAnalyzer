import fs from "fs";
import { execSync } from "child_process";
import {glob} from 'glob';
import path from "path";
import crypto from 'crypto';
import {config} from '../../config';
import {pool} from '../../infra/database';
import format from 'pg-format';

export const processRepo = async (repoUrl:string): Promise<void> =>{
    const uniqueId=crypto.randomBytes(8).toString('hex');
    try{
        const targetDirectory = path.join(config.ROOT_PATH,config.CACHE_FOLDER_NAME,`repo_${uniqueId}`);
        const schemaDirectory = path.join(config.ROOT_PATH,"infra","database","schema.sql");
        const schema=fs.readFileSync(schemaDirectory,'utf-8');
        await pool.query(schema);

        console.log(`starting repo clone at ${targetDirectory}`);

        fs.mkdirSync(path.dirname(targetDirectory),{recursive:true});
        execSync(`git clone --depth 1 --single-branch ${repoUrl} ${targetDirectory}`, {
            stdio: 'inherit' // This streams the progress straight to your terminal log
        });
        console.log("cloning successfull");

        const result=await pool.query(
            `INSERT INTO repositories (repo_url) 
            VALUES ($1) 
            ON CONFLICT (repo_url) DO UPDATE SET cloned_at = CURRENT_TIMESTAMP
            RETURNING id`, [repoUrl]
        );
        const repoId=result.rows[0].id;
        console.log("repo registered in repositories db");

        const files = await glob("**/*", {
        cwd: targetDirectory,
        ignore: [
            '.git/**', 'node_modules/**', 'dist/**', 'package-lock.json',
            '**/*.png', '**/*.jpg', '**/*.jpeg', '**/*.gif', '**/*.ico', '**/*.pdf'
        ],
        });

        const fileInsertRows: [number, string, string , string][]=[];
        for ( const filePath of files){
            const fullPath=path.join(targetDirectory, filePath);
            try{
                const content = await fs.promises.readFile(fullPath,'utf-8');
                const filename= path.basename(filePath);
                fileInsertRows.push([repoId,filePath, filename, content]);
            }
            catch(err){
                console.log(`skipping unreadable file ${fullPath}`);
            }
        }
        if (fileInsertRows.length>0){
            console.log(`inserting file content into db`);
            const query=format('INSERT INTO repo_files (repo_id, file_path, file_name, content) VALUES %L',fileInsertRows);
            await pool.query(query);
            console.log("file content written to DB");
        }
        else{
            console.log("no valid readable file found so no entry to be made in db");
        }
    }
    catch(err){
        console.log(`pipeline for ${repoUrl} encountered an error : `,err);
        throw err;
    }
}

