
import jwt from "jsonwebtoken";

export function exigirAutenticacao(req, res, next) {
  const autorizacao = req.headers.authorization || "";
  const [tipo, token] = autorizacao.split(" ");

  if (tipo !== "Bearer" || !token) {
    return res.status(401).json({
      erro: "Acesso negado. Faça login para continuar."
    });
  }

  const segredo = process.env.JWT_SECRET;

  if (!segredo || segredo.length < 32) {
    return res.status(503).json({
      erro: "Autenticação não configurada no servidor."
    });
  }

  try {
    req.usuario = jwt.verify(token, segredo, {
      algorithms: ["HS256"]
    });
    next();
  } catch {
    return res.status(401).json({
      erro: "Sessão inválida ou expirada. Faça login novamente."
    });
  }
}
