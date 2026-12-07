import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/useAuth";
import { useToast } from "../../contexts/useToast";
import { useAtividade, useAlterarAtividade } from "../../queries";
import Cabecalho from "../../components/ui/Cabecalho";
import Botao from "../../components/ui/Botao";
import Alerta from "../../components/ui/Alerta";
import { Carregando, Erro } from "../../components/ui/Estado";
import FormularioAtividade from "./FormularioAtividade";

export default function EditarAtividade() {
  const { id } = useParams();
  const navegar = useNavigate();
  const { usuario } = useAuth();
  const toast = useToast();

  const { data: atividade, isLoading, isError, error, refetch } = useAtividade(usuario?.id, id);
  const alterar = useAlterarAtividade();

  if (isLoading) return <Carregando />;
  if (isError) return <Erro mensagem={error.message} aoTentarNovamente={refetch} />;
  if (!atividade) return <Erro mensagem="Atividade nao encontrada." />;

  if (atividade.situacao === "Aprovada") {
    return (
      <>
        <Cabecalho titulo="Editar atividade complementar" subtitulo={atividade.titulo} />
        <Alerta variante="aviso">Atividades aprovadas nao podem ser editadas.</Alerta>
        <Botao variante="contorno" className="mt-4" onClick={() => navegar("/app/atividades")}>
          Voltar
        </Botao>
      </>
    );
  }

  const valoresIniciais = {
    categoria: atividade.categoria ?? "Ensino",
    titulo: atividade.titulo ?? "",
    data: atividade.data ?? "",
    horas: atividade.horas ?? "",
    descricao: atividade.descricao ?? "",
    comprovante: atividade.comprovante ?? "",
  };

  async function aoSalvar(dados) {
    await alterar.mutateAsync({ id, dados });
    toast.sucesso("Atividade atualizada com sucesso!");
    navegar("/app/atividades");
  }

  return (
    <FormularioAtividade
      key={id}
      valoresIniciais={valoresIniciais}
      aoSalvar={aoSalvar}
      titulo="Editar atividade complementar"
      subtitulo="Atualize os dados e, se necessario, troque o certificado"
      rotuloBotao="Salvar alteracoes"
    />
  );
}