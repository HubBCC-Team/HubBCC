import { prisma } from "../lib/prisma.js";

export async function buscarOfertaPorId(id) {
  const ofertaId = Number(id);
  if (!Number.isInteger(ofertaId) || ofertaId <= 0) return null;

  return prisma.oferta.findUnique({
    where: { id: ofertaId },
  });
}

// Mantem o contrato usado por agendamentos enquanto a ocupacao passa a ser
// persistida junto com a oferta.
export function definirVagasOcupadas(id, vagasOcupadas) {
  const ofertaId = Number(id);
  if (!Number.isInteger(ofertaId) || ofertaId <= 0) return;

  void prisma.oferta
    .update({
      where: { id: ofertaId },
      data: { vagasOcupadas },
    })
    .catch((erro) => console.error("Erro ao atualizar vagas da oferta.", erro));
}
