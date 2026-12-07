import { Buffer } from "node:buffer";
import { test, expect } from "@playwright/test";

test.describe("Fluxo E2E — Atividades Complementares", () => {
  test("bloqueia acesso nao autenticado a rota protegida de atividades", async ({
    page,
  }) => {
    await page.goto("http://localhost:5173/app/atividades");
    await expect(page).toHaveURL(/login/);
  });

  test("cadastro, login, listagem e registro de atividade com upload multipart", async ({
    page,
    request,
  }) => {
    const sufixo = Date.now();
    const emailTeste = `aluno.e2e.${sufixo}@cefet-rj.br`;
    const senhaTeste = "Senha@123";
    const matriculaTeste = `2026${String(sufixo).slice(-6)}`;
    const tituloAtividade = `Semana de Computacao E2E ${sufixo}`;

    const respostaCadastro = await request.post(
      "http://localhost:3001/auth/cadastro",
      {
        data: {
          nome: "Aluno Teste E2E",
          email: emailTeste,
          senha: senhaTeste,
          matricula: matriculaTeste,
          periodo: "4o periodo",
          telefone: "(21) 99999-9999",
        },
      },
    );
    expect(respostaCadastro.status()).toBe(201);

    await page.goto("http://localhost:5173/login");
    await page.getByLabel(/e-mail/i).fill(emailTeste);
    await page.getByLabel(/senha/i).fill(senhaTeste);
    await page.getByRole("button", { name: /entrar/i }).click();

    await page.goto("http://localhost:5173/app/atividades");
    await expect(
      page.getByRole("heading", { name: /atividades/i }),
    ).toBeVisible();

    await page.goto("http://localhost:5173/app/atividades/nova");
    await page.getByLabel(/nome da atividade/i).fill(tituloAtividade);
    await page.getByLabel(/data de conclusao/i).fill("2026-11-20");
    await page.getByLabel(/carga horaria/i).fill("10");

    await page.locator('input[type="file"]').setInputFiles({
      name: "certificado-e2e.pdf",
      mimeType: "application/pdf",
      buffer: Buffer.from("%PDF-1.4\n%Certificado E2E"),
    });

    await page.getByRole("button", { name: /registrar atividade/i }).click();

    await expect(page).toHaveURL(/\/app\/atividades$/);
    await expect(page.getByText(tituloAtividade).first()).toBeVisible();
  });
});