
import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../db.js";

const router = Router();

router.post("/login", async (req, res, next) => {
  try {
    const { email, senha } = req.body ?? {};

    if (
      typeof email !== "string" ||
      typeof senha !== "string" ||
      !email.trim() ||
      !senha
    ) {
      return res.status(400).json({
        erro: "Informe e-mail e senha.",
      });
    }

    const [usuarios] = await db.query(
      "SELECT id_usuario, nome, email, senha_hash FROM usuario WHERE email = ? LIMIT 1",
      [email.trim()]
    );

    const usuario = usuarios[0];

    if (!usuario || !(await bcrypt.compare(senha, usuario.senha_hash))) {
      return res.status(401).json({
        erro: "E-mail ou senha inválidos.",
      });
    }

    const segredo = process.env.JWT_SECRET;

    if (!segredo || segredo.length < 32) {
      return res.status(503).json({
        erro: "Autenticação não configurada no servidor.",
      });
    }

    const token = jwt.sign(
      {
        sub: String(usuario.id_usuario),
      },
      segredo,
      { expiresIn: "2h", algorithm: "HS256" }
    );

    return res.json({
      token,
      usuario: {
        id_usuario: usuario.id_usuario,
        nome: usuario.nome,
        email: usuario.email,
      },
    });
  } catch (erro) {
    next(erro);
  }
});

export default router;