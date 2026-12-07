import { prisma } from "../lib/prisma.js";

export async function buscarOfertaPorId(id) {
  const ofertaId = Number(id);
  if (!Number.isInteger(ofertaId) || ofertaId <= 0) return null;

  return prisma.oferta.findUnique({
    where: { id: ofertaId },
  });
}

// Mantem o contrato usado por agendamentos e persiste a ocupacao da oferta.
export async function definirVagasOcupadas(id, vagasOcupadas) {
  const ofertaId = Number(id);
  if (!Number.isInteger(ofertaId) || ofertaId <= 0) return null;

  return prisma.oferta.update({
    where: { id: ofertaId },
    data: { vagasOcupadas },
  });
}
