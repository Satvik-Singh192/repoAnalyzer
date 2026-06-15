import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import git from 'isomorphic-git';
import { Pool } from "pg";
import { config } from "../../config";


export const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'mydb',
  password: process.env.DB_PASSWORD || 'password', 
  port: 5432,
});