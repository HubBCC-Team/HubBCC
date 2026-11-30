import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function buscarOfertaPorId(id) {
  const ofertaId = Number(id);
  if (!Number.isInteger(ofertaId)) return null;
  return prisma.oferta.findUnique({ where: { id: ofertaId } });
}

export async function obterOfertaPorId(id) {
  return buscarOfertaPorId(id);
}

export default buscarOfertaPorId;
