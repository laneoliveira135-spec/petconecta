import "dotenv/config";
import express from "express";
import db from "./db.js";
import doadores from "./routes/doadores.js";
import itens from "./routes/itens.js";
import doacoes from "./routes/doacoes.js";
import auth from "./routes/auth.js";
import { exigirAutenticacao } from "./autenticacao.js";
const app=express();
app.use(express.json());
app.get("/api/health",async(_req,res)=>{
 let banco="ok";
 try{await db.query("SELECT 1");}catch{banco="sem conexão";}
 res.json({status:"ok",banco,app:"PetConecta",hora:new Date().toISOString()});
});
app.use("/api/auth", auth);
app.use("/api/doadores", exigirAutenticacao, doadores);
app.use("/api/itens", exigirAutenticacao, itens);
app.use("/api/doacoes", exigirAutenticacao, doacoes);
app.use((erro,_req,res,_next)=>{
 if(erro.type==="entity.parse.failed")return res.status(400).json({erro:"JSON inválido no corpo da requisição"});
 console.error(erro);res.status(500).json({erro:"Erro interno no servidor"});
});
const PORT=process.env.PORT || 3000;
app.listen(PORT,()=>console.log(`API PetConecta rodando em http://localhost:${PORT}`));
