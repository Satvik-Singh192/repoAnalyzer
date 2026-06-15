import { Request, Response } from "express";
import { processRepoUrl } from "../domain/fetchGithub";

export const fetchGithub =async  (req: Request, res: Response)=>{
    const {repoUrl}=req.body;
    if(!repoUrl){
        return res.status(400).json({"error": "repoUrl is required"});
    }

    try{
        await processRepoUrl(repoUrl);
        return res.status(200).json({ 
        status: 'success', 
        message: `Successfully cloned and stored data for ${repoUrl}` 
        });
    } catch (error: any) {
        return res.status(500).json({ 
        status: 'error', 
        message: error.message || 'An error occurred during indexing.' 
        });
    }

}