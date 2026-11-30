// -----------------------------------------------------------------------------
// routes/ofertas.js
// CRUD persistente de ofertas de monitoria/tutoria.       Responsavel: Mina
// -----------------------------------------------------------------------------
import express from "express";
import { z } from "zod";

import { prisma } from "../lib/prisma.js";
import { autenticar } from "../middlewares/autenticacao.js";

const router = express.Router();

const horarioSchema = z.object({
  id: z.string().min(1),
  dia: z.string().min(1),
  inicio: z.string().min(1),
  fim: z.string().min(1),
});

const ofertaSchema = z.object({
  disciplinaId: z.coerce.number().int().positive().nullable().optional(),
  disciplina: z.string().trim().min(1),
  titulo: z.string().trim().min(1),
  assunto: z.string().trim().min(1),
  tipo: z.string().trim().min(1),
  modalidade: z.string().trim().min(1),
  local: z.string().trim().min(1),
  gratuita: z.boolean(),
  valor: z.coerce.number().min(0),
  vagas: z.coerce.number().int().positive(),
  descricao: z.string().trim().min(1),
  horarios: z.array(horarioSchema).min(1),
});

const ehAdmin = (usuario) => usuario.perfil === "admin";
const ehDono = (usuario, oferta) => oferta.monitorId === usuario.id;

function errosDaValidacao(resultado) {
  return resultado.error.flatten();
}

function iniciaisDo(nome) {
  return nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase() ?? "")
    .join("");
}

router.use(autenticar);

// GET /ofertas
router.get("/", async (_req, res) => {
  try {
    const ofertas = await prisma.oferta.findMany({ orderBy: { id: "asc" } });
    return res.json(ofertas);
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ mensagem: "Erro interno do servidor." });
  }
});

// GET /ofertas/:id
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ mensagem: "ID invalido." });
  }

  try {
    const oferta = await prisma.oferta.findUnique({ where: { id } });
    if (!oferta) return res.status(404).json({ mensagem: "Oferta nao encontrada." });
    return res.json(oferta);
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ mensagem: "Erro interno do servidor." });
  }
});

// POST /ofertas
router.post("/", async (req, res) => {
  if (req.usuario.perfil !== "monitor") {
    return res.status(403).json({ mensagem: "Apenas monitores podem criar ofertas." });
  }

  const resultado = ofertaSchema.safeParse(req.body);
  if (!resultado.success) {
    return res.status(400).json({ erros: errosDaValidacao(resultado) });
  }

  try {
    const oferta = await prisma.oferta.create({
      data: {
        ...resultado.data,
        monitorId: req.usuario.id,
        monitor: req.usuario.nome,
        iniciais: iniciaisDo(req.usuario.nome),
      },
    });
    return res.status(201).json(oferta);
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ mensagem: "Erro interno do servidor." });
  }
});

// PUT /ofertas/:id
router.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ mensagem: "ID invalido." });
  }

  const resultado = ofertaSchema.safeParse(req.body);
  if (!resultado.success) {
    return res.status(400).json({ erros: errosDaValidacao(resultado) });
  }

  try {
    const oferta = await prisma.oferta.findUnique({ where: { id } });
    if (!oferta) return res.status(404).json({ mensagem: "Oferta nao encontrada." });
    if (!ehAdmin(req.usuario) && !ehDono(req.usuario, oferta)) {
      return res.status(403).json({ mensagem: "Voce nao pode alterar esta oferta." });
    }

    const atualizada = await prisma.oferta.update({
      where: { id },
      data: resultado.data,
    });
    return res.json(atualizada);
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ mensagem: "Erro interno do servidor." });
  }
});

// DELETE /ofertas/:id
router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ mensagem: "ID invalido." });
  }

  try {
    const oferta = await prisma.oferta.findUnique({ where: { id } });
    if (!oferta) return res.status(404).json({ mensagem: "Oferta nao encontrada." });
    if (!ehAdmin(req.usuario) && !ehDono(req.usuario, oferta)) {
      return res.status(403).json({ mensagem: "Voce nao pode excluir esta oferta." });
    }

    await prisma.oferta.delete({ where: { id } });
    return res.status(204).send();
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ mensagem: "Erro interno do servidor." });
  }
});

export default router;
