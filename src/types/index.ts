export interface CacheMetaData{
    repositories: RepoEntry[];
    lastCleanUp: string;
}
export interface RepoEntry{
    repoUrl: string;
    createdAt: string;
    lastUsed: string;
    size: Number;
}