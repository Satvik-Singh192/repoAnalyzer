import { Request, Response} from 'express';
import express from 'express';
import router from './interface';

const app=express();
app.use(express.json());
const PORT=3000;

app.get('/', (req: Request ,res: Response)=>{
    console.log("server is working \n");
    return res.json({"ping":"pong"});
});

app.use('/',router);

app.listen(PORT,(err)=>{
    if(err){
        console.log(`failed to start the server : ${err}`);
        return;
    }
    console.log(`server listening on localhost:${PORT}`);
})