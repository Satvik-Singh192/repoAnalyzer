import { processRepo } from "../../infra/fetchGithub";

export const processRepoUrl = async (repoUrl: string):Promise<void> => {
        await processRepo(repoUrl);
}