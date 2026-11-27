import { Router } from "express";
import db from "../db.js";
import { validarDoador } from "../validacao.js";
const router=Router();
const campos="id_doador, nome, email, telefone, data_cadastro";
function idValido(valor){return /^[1-9]\d*$/.test(valor) && Number.isSafeInteger(Number(valor));}
router.get("/",async(_req,res)=>{const [linhas]=await db.execute(`SELECT ${campos} FROM doador ORDER BY nome`);res.json(linhas);});
router.get("/:id",async(req,res)=>{
 if(!idValido(req.params.id))return res.status(400).json({erro:"Identificador inválido"});
 const [linhas]=await db.execute(`SELECT ${campos} FROM doador WHERE id_doador = ?`,[req.params.id]);
 if(!linhas.length)return res.status(404).json({erro:"Doador não encontrado"});
 res.json(linhas[0]);
});
router.post("/",async(req,res)=>{
 const erro=validarDoador(req.body);if(erro)return res.status(400).json({erro});
 const nome=req.body.nome.trim(),email=req.body.email || null,telefone=req.body.telefone || null;
 try{const [r]=await db.execute("INSERT INTO doador(nome,email,telefone) VALUES(?,?,?)",[nome,email,telefone]);res.status(201).json({id_doador:r.insertId,nome,email,telefone});}
 catch(e){if(e.code==="ER_DUP_ENTRY")return res.status(409).json({erro:"E-mail já cadastrado"});throw e;}
});
router.put("/:id",async(req,res)=>{
 if(!idValido(req.params.id))return res.status(400).json({erro:"Identificador inválido"});
 const erro=validarDoador(req.body);if(erro)return res.status(400).json({erro});
 const nome=req.body.nome.trim(),email=req.body.email || null,telefone=req.body.telefone || null;
 try{const [r]=await db.execute("UPDATE doador SET nome=?, email=?, telefone=? WHERE id_doador=?",[nome,email,telefone,req.params.id]);
 if(!r.affectedRows)return res.status(404).json({erro:"Doador não encontrado"});
 res.json({id_doador:Number(req.params.id),nome,email,telefone});}
 catch(e){if(e.code==="ER_DUP_ENTRY")return res.status(409).json({erro:"E-mail já cadastrado"});throw e;}
});
router.delete("/:id",async(req,res)=>{
 if(!idValido(req.params.id))return res.status(400).json({erro:"Identificador inválido"});
 try{const [r]=await db.execute("DELETE FROM doador WHERE id_doador=?",[req.params.id]);if(!r.affectedRows)return res.status(404).json({erro:"Doador não encontrado"});res.status(204).end();}
 catch(e){if(e.code==="ER_ROW_IS_REFERENCED_2")return res.status(409).json({erro:"Doador possui doações registradas e não pode ser excluído"});throw e;}
});
export default router;
