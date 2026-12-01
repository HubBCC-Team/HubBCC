// -----------------------------------------------------------------------------
// routes/ofertas.js
// CRUD persistente de ofertas de monitoria/tutoria.       Responsavel: Mina
// -----------------------------------------------------------------------------
import express from "express";
import { z } from "zod";

import { prisma } from "../lib/prisma.js";
import { autenticar } from "../middlewares/autenticacao.js";
import { ofertaFiltrosSchema } from "../schemas/ofertaSchema.js";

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

const ofertaAtualizacaoSchema = ofertaSchema
  .partial()
  .refine((dados) => Object.keys(dados).length > 0, {
    message: "Envie ao menos um campo para alterar.",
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

function idDoFiltro(valor) {
  if (!valor) return undefined;
  const id = Number(valor);
  return Number.isInteger(id) && id > 0 ? id : null;
}

router.use(autenticar);

// GET /ofertas?busca=&disciplinaId=&tipo=&modalidade=&gratuita=&monitorId=
router.get("/", async (req, res) => {
  const resultado = ofertaFiltrosSchema.safeParse(req.query);
  if (!resultado.success) {
    return res.status(400).json({ erros: errosDaValidacao(resultado) });
  }

  const { busca, disciplinaId, tipo, modalidade, gratuita, monitorId } = resultado.data;
  const disciplinaIdNumerica = idDoFiltro(disciplinaId);
  const monitorIdNumerico = idDoFiltro(monitorId);

  // A implementacao anterior simplesmente nao encontrava resultados para IDs invalidos.
  if (disciplinaIdNumerica === null || monitorIdNumerico === null) {
    return res.json([]);
  }

  const where = {};
  if (busca) {
    where.OR = [
      { titulo: { contains: busca, mode: "insensitive" } },
      { disciplina: { contains: busca, mode: "insensitive" } },
      { monitor: { contains: busca, mode: "insensitive" } },
    ];
  }
  if (disciplinaIdNumerica !== undefined) where.disciplinaId = disciplinaIdNumerica;
  if (tipo) where.tipo = tipo;
  if (modalidade) where.modalidade = modalidade;
  if (gratuita !== undefined) where.gratuita = gratuita === "true";
  if (monitorIdNumerico !== undefined) where.monitorId = monitorIdNumerico;

  try {
    const ofertas = await prisma.oferta.findMany({
      where,
      orderBy: { id: "asc" },
    });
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

  const dados = resultado.data;
  if (dados.gratuita) {
    dados.valor = 0;
  } else if (!(dados.valor > 0)) {
    return res.status(400).json({ mensagem: "Informe o valor por atendimento." });
  }

  try {
    const oferta = await prisma.oferta.create({
      data: {
        ...dados,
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

  const resultado = ofertaAtualizacaoSchema.safeParse(req.body);
  if (!resultado.success) {
    return res.status(400).json({ erros: errosDaValidacao(resultado) });
  }

  try {
    const oferta = await prisma.oferta.findUnique({ where: { id } });
    if (!oferta) return res.status(404).json({ mensagem: "Oferta nao encontrada." });
    if (!ehAdmin(req.usuario) && !ehDono(req.usuario, oferta)) {
      return res.status(403).json({ mensagem: "Voce nao pode alterar esta oferta." });
    }

    const dados = resultado.data;

    if (dados.vagas !== undefined && dados.vagas < oferta.vagasOcupadas) {
      return res.status(409).json({
        mensagem: `Ja existem ${oferta.vagasOcupadas} vaga(s) ocupada(s). Nao e possivel reduzir abaixo disso.`,
      });
    }

    const gratuita = dados.gratuita ?? oferta.gratuita;
    const valor = dados.valor ?? oferta.valor;
    if (gratuita) {
      dados.valor = 0;
    } else if (!(valor > 0)) {
      return res.status(400).json({ mensagem: "Informe o valor por atendimento." });
    }

    const atualizada = await prisma.oferta.update({
      where: { id },
      data: dados,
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
