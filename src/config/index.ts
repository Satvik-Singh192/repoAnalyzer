import dotenv from "dotenv";
import path from "path";

dotenv.config();

export const config = {
    PORT : parseInt(process.env.PORT||"3000", 10),
    CACHE_FOLDER_NAME: process.env.CACHE_FOLDER_NAME||"defaultRepos",
    ROOT_PATH: path.resolve(__dirname,"../"),
    DATABASE_URL: process.env.DATABASE_URL,
};
