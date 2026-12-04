import "dotenv/config";
import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import db from "../server/db.js";

const [nome, email] = process.argv.slice(2).map((valor) => valor.trim());

try {
  if (!nome || nome.length > 150 || !email || email.length > 100 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    console.error('Uso: node scripts/criar-usuario.js "Nome completo" "email@exemplo.com"');
    process.exitCode = 1;
  } else {
    const senha = randomBytes(18).toString("base64url");
    const hash = await bcrypt.hash(senha, 12);
    await db.execute(
      "INSERT INTO usuario (nome, email, senha_hash) VALUES (?, ?, ?)",
      [nome, email, hash],
    );
    console.log(`Conta criada para ${email}. Guarde a senha exibida a seguir.\n${senha}`);
  }
} catch (erro) {
  if (erro.code === "ER_DUP_ENTRY") {
    console.error("Já existe uma conta com esse e-mail. A senha existente continua válida.");
  } else {
    console.error(`Não foi possível criar a conta (${erro.code ?? "erro interno"}). Confira a conexão e a tabela usuario.`);
  }
  process.exitCode = 1;
} finally {
  await db.end();
}
