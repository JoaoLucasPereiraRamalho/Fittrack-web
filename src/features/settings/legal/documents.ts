export type LegalDocumentType = "TERMS_OF_USE" | "PRIVACY_POLICY";

export interface LegalDocument {
  type: LegalDocumentType;
  title: string;
  path: string;
  /** Mesma versão de system_settings na API; texto novo exige versão nova nos dois lados. */
  version: string;
  sections: { heading: string; paragraphs: string[] }[];
}

const REVIEW_NOTE =
  "Texto preliminar, em revisão jurídica antes da abertura do beta. A versão aceita fica registrada na sua conta.";

export const TERMS_OF_USE: LegalDocument = {
  type: "TERMS_OF_USE",
  title: "Termos de uso",
  path: "/termos",
  version: "2026-11-01",
  sections: [
    { heading: "Sobre este documento", paragraphs: [REVIEW_NOTE] },
    {
      heading: "O serviço",
      paragraphs: [
        "O FitTrack Pro liga treinadores e alunos: o treinador prescreve fichas de treino e acompanha a evolução; o aluno registra os treinos no aplicativo, inclusive sem internet.",
        "O serviço não substitui avaliação médica. O treinador é responsável pelas prescrições que faz, conforme o registro profissional dele.",
      ],
    },
    {
      heading: "Sua conta",
      paragraphs: [
        "Você mantém o e-mail e a senha em segurança e avisa o suporte se suspeitar de uso indevido.",
        "O treinador só vê os dados de alunos vinculados a ele, e o vínculo pode ser encerrado por qualquer um dos dois a qualquer momento.",
      ],
    },
    {
      heading: "Uso aceitável",
      paragraphs: [
        "Não é permitido enviar conteúdo ilegal, ofensivo ou de terceiros sem autorização, nem tentar acessar dados de outras contas.",
      ],
    },
    {
      heading: "Mudanças",
      paragraphs: [
        "Quando estes termos mudarem, você verá a versão nova e só continua usando o serviço depois de aceitá-la.",
      ],
    },
  ],
};

export const PRIVACY_POLICY: LegalDocument = {
  type: "PRIVACY_POLICY",
  title: "Política de privacidade",
  path: "/privacidade",
  version: "2026-11-01",
  sections: [
    { heading: "Sobre este documento", paragraphs: [REVIEW_NOTE] },
    {
      heading: "Dados que tratamos",
      paragraphs: [
        "Conta: nome, e-mail, fuso horário e, para treinadores, o CREF.",
        "Treino: fichas, séries registradas, cargas, observações e mensagens com o treinador.",
        "Saúde (dado sensível, LGPD art. 11): anamnese, medidas corporais e arquivos de saúde enviados pelo aluno, só com consentimento específico.",
      ],
    },
    {
      heading: "Para que usamos",
      paragraphs: [
        "Para prestar o serviço: mostrar a ficha, registrar o treino, calcular a evolução e as conquistas e permitir a conversa entre treinador e aluno.",
        "E-mails de serviço (confirmação de conta, senha, exportação e exclusão) são sempre enviados. Novidades e pesquisas só com o consentimento de comunicação, que pode ser retirado a qualquer momento.",
      ],
    },
    {
      heading: "Quem vê",
      paragraphs: [
        "O treinador vinculado vê os treinos e, com o seu consentimento, os dados de saúde. Cada leitura dos dados de saúde fica registrada e aparece para o aluno.",
        "Os dados ficam em provedores de nuvem contratados para hospedar o serviço e não são vendidos nem usados para publicidade.",
      ],
    },
    {
      heading: "Seus direitos",
      paragraphs: [
        "Você pode ver os consentimentos dados, retirar os de saúde e de comunicação, exportar seus dados e excluir a conta, tudo pela tela de Privacidade.",
        "A exclusão tem um prazo de arrependimento; depois dele, os dados pessoais são apagados ou anonimizados.",
      ],
    },
  ],
};

export const LEGAL_DOCUMENTS: Record<LegalDocumentType, LegalDocument> = {
  TERMS_OF_USE,
  PRIVACY_POLICY,
};
