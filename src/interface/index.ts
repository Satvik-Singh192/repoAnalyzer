import { Router } from "express";
import { fetchGithub } from "./fetchGithub";
const router=Router();

router.post('/fetch_github',fetchGithub);

export default router;