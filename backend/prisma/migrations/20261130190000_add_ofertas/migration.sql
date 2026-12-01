CREATE TABLE "Oferta" (
    "id" SERIAL NOT NULL,
    "disciplinaId" INTEGER,
    "disciplina" TEXT NOT NULL,
    "titulo" TEXT NOT NULL,
    "assunto" TEXT NOT NULL,
    "monitorId" INTEGER NOT NULL,
    "monitor" TEXT NOT NULL,
    "iniciais" TEXT NOT NULL,
    "tipo" TEXT NOT NULL,
    "modalidade" TEXT NOT NULL,
    "local" TEXT NOT NULL,
    "gratuita" BOOLEAN NOT NULL DEFAULT true,
    "valor" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "vagas" INTEGER NOT NULL,
    "vagasOcupadas" INTEGER NOT NULL DEFAULT 0,
    "nota" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "totalAvaliacoes" INTEGER NOT NULL DEFAULT 0,
    "descricao" TEXT NOT NULL,
    "horarios" JSONB NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Oferta_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Oferta_monitorId_idx" ON "Oferta"("monitorId");
CREATE INDEX "Oferta_disciplinaId_idx" ON "Oferta"("disciplinaId");

ALTER TABLE "Oferta"
ADD CONSTRAINT "Oferta_monitorId_fkey"
FOREIGN KEY ("monitorId") REFERENCES "Usuario"("id")
ON DELETE CASCADE ON UPDATE CASCADE;
