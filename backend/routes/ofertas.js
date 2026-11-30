import express from "express";
import { z } from "zod";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

const ofertaSchema = z.object({
  disciplina: z.string().min(1),
  tipo: z.string().min(1),
  descricao: z.string().min(1),
  local: z.string().min(1),
  vagas: z.coerce.number().int().positive(),
  horarios: z.array(z.string().min(1)).min(1),
});

const getUsuarioId = (req) => req.user?.id ?? req.user?.usuarioId ?? req.usuario?.id;
const getPerfil = (req) => req.user?.perfil ?? req.user?.tipo ?? req.usuario?.perfil;
const isAdmin = (req) => getPerfil(req) === "admin";

router.get("/", async (req, res) => {
  try {
    const ofertas = await prisma.oferta.findMany({ orderBy: { id: "asc" } });
    return res.json(ofertas);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ mensagem: "Erro ao listar ofertas." });
  }
});

router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ mensagem: "ID inválido." });

  try {
    const oferta = await prisma.oferta.findUnique({ where: { id } });
    if (!oferta) return res.status(404).json({ mensagem: "Oferta não encontrada." });
    return res.json(oferta);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ mensagem: "Erro ao consultar oferta." });
  }
});

router.post("/", async (req, res) => {
  const usuarioId = getUsuarioId(req);
  if (!usuarioId) return res.status(401).json({ mensagem: "Não autenticado." });
  if (getPerfil(req) !== "monitor" && !isAdmin(req)) {
    return res.status(403).json({ mensagem: "Apenas monitores podem criar ofertas." });
  }

  const parsed = ofertaSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ erros: parsed.error.flatten() });

  try {
    const oferta = await prisma.oferta.create({
      data: { ...parsed.data, monitorId: usuarioId },
    });
    return res.status(201).json(oferta);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ mensagem: "Erro ao criar oferta." });
  }
});

router.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const usuarioId = getUsuarioId(req);
  if (!Number.isInteger(id)) return res.status(400).json({ mensagem: "ID inválido." });
  if (!usuarioId) return res.status(401).json({ mensagem: "Não autenticado." });

  const parsed = ofertaSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ erros: parsed.error.flatten() });

  try {
    const oferta = await prisma.oferta.findUnique({ where: { id } });
    if (!oferta) return res.status(404).json({ mensagem: "Oferta não encontrada." });
    if (!isAdmin(req) && oferta.monitorId !== usuarioId) {
      return res.status(403).json({ mensagem: "Você não pode alterar esta oferta." });
    }

    const atualizada = await prisma.oferta.update({ where: { id }, data: parsed.data });
    return res.json(atualizada);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ mensagem: "Erro ao atualizar oferta." });
  }
});

router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const usuarioId = getUsuarioId(req);
  if (!Number.isInteger(id)) return res.status(400).json({ mensagem: "ID inválido." });
  if (!usuarioId) return res.status(401).json({ mensagem: "Não autenticado." });

  try {
    const oferta = await prisma.oferta.findUnique({ where: { id } });
    if (!oferta) return res.status(404).json({ mensagem: "Oferta não encontrada." });
    if (!isAdmin(req) && oferta.monitorId !== usuarioId) {
      return res.status(403).json({ mensagem: "Você não pode excluir esta oferta." });
    }

    await prisma.oferta.delete({ where: { id } });
    return res.status(204).send();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ mensagem: "Erro ao excluir oferta." });
  }
});

export default router;
