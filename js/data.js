/**
 * Conteúdo do portal. Edite aqui nomes, ícones e links — o app.js monta a página a partir deste arquivo.
 *
 * Ícones: classes do Font Awesome 6 (https://fontawesome.com/search?o=r&m=free).
 * Linhas do card: string = texto normal; { i: "texto" } = texto em itálico.
 * href: destino do card. Sem href, usa DEFAULT_HREF.
 */
(function () {
  "use strict";

  var DEFAULT_HREF = "https://www.unip.br/aluno/central/sistemas";

  window.PORTAL_DATA = {
    defaultHref: DEFAULT_HREF,

    user: {
      name: "Felipe Matheus P dos Santos",
      email: "felipe.santos198@aluno.unip.br"
    },

    links: {
      profile: DEFAULT_HREF,
      logout: "https://www.unip.br/",
      privacy: "https://www.unip.br/"
    },

    sections: [
      {
        id: "documentos",
        title: "Documentos e Identificação",
        icon: "fa-solid fa-id-card",
        cards: [
          { lines: ["Documentos do Aluno"], icon: "fa-solid fa-id-card", featured: true },
          { lines: ["Carteirinha"], icon: "fa-regular fa-address-card" }
        ]
      },
      {
        id: "atendimento",
        title: "Atendimento",
        icon: "fa-solid fa-headset",
        cards: [{ lines: ["Ouvidoria"], icon: "fa-solid fa-headset" }]
      },
      {
        id: "secretaria",
        title: "Secretaria e Serviços",
        icon: "fa-solid fa-building",
        cards: [
          {
            lines: ["Inteligência da Empregabilidade"],
            icon: "fa-solid fa-user-tie",
            featured: true,
            badge: "Análise sobre a sua formação"
          },
          { lines: ["Office"], icon: "fa-brands fa-windows" },
          { lines: ["Calendário"], icon: "fa-regular fa-calendar-days" },
          { lines: ["Secretaria", { i: "On-line" }], icon: "fa-solid fa-headset", href: "secretaria-online.html" }
        ]
      },
      {
        id: "academico",
        title: "Acadêmico",
        icon: "fa-solid fa-graduation-cap",
        cards: [
          { lines: ["Disciplina", { i: "On-line" }], icon: "fa-solid fa-laptop-file" },
          {
            lines: ["Trabalhos Acadêmicos", "(APS, Estágio, PIM)"],
            icon: "fa-solid fa-chalkboard-user",
            href: "trabalhos-academicos.html"
          },
          { lines: ["Atividades Complementares"], icon: "fa-solid fa-chalkboard-user" },
          {
            lines: ["Sistema", { i: "On-line" }, "de Revisão Básica de Conteúdos"],
            icon: "fa-solid fa-computer"
          }
        ]
      },
      {
        id: "estagio",
        title: "Estágio",
        icon: "fa-solid fa-briefcase",
        cards: [
          { lines: ["Procedimentos e Orientações de Estágio"], icon: "fa-solid fa-list-ul" },
          { lines: ["Postagem de Documentos de Estágio"], icon: "fa-solid fa-file-signature" }
        ]
      },
      {
        id: "bibliotecas",
        title: "Bibliotecas e Conteúdo",
        icon: "fa-solid fa-book",
        cards: [
          { lines: ["Minha Biblioteca"], icon: "fa-solid fa-book-open-reader" },
          { lines: ["Biblioteca Virtual"], icon: "fa-solid fa-house-laptop" }
        ]
      },
      {
        id: "eventos",
        title: "Eventos",
        icon: "fa-regular fa-calendar",
        cards: [
          { lines: ["Feira do Futuro Profissional 2026"], icon: "fa-solid fa-briefcase" },
          { lines: ["Vídeos de Procedimentos Acadêmicos"], icon: "fa-solid fa-display" },
          { lines: ["Eventos", { i: "On-line" }], icon: "fa-solid fa-video" }
        ]
      },
      {
        id: "internacionalizacao",
        title: "Internacionalização e Parcerias",
        icon: "fa-solid fa-earth-americas",
        cards: [
          { lines: ["Capacitação em Internacionalização Acadêmica"], icon: "fa-solid fa-earth-americas" },
          { lines: ["Ação de Cadastramento – Agentes de Integração"], icon: "fa-solid fa-file-pen" },
          {
            lines: ["Iniciação Científica e de Desenvolvimento Tecnológico e Inovação"],
            icon: "fa-solid fa-clipboard-check"
          }
        ]
      }
    ],

    // Itens do menu que não são seções da página (abrem um link).
    extraMenu: [{ label: "Pesquisa CPA", icon: "fa-solid fa-square-poll-vertical", href: DEFAULT_HREF }],

    // Página "Secretaria Online" (secretaria-online.html).
    // Itens de menu sem href abrem defaultHref. sub: true = subtítulo destacado (amarelo).
    // noLink: true = item sem nenhum link (não redireciona).
    secretaria: {
      menu: [
        {
          label: "Solicitação de Serviços",
          items: [
            "Alteração de Dados Pessoais",
            "Atestado de Frequência - Período letivo atual",
            "Atestado de Frequência - Períodos anteriores",
            "Atestado de Matrícula (diferenciado)",
            "Atestado de Matrícula - Simples",
            "Certidão de Estudos",
            "Cancelamento de Pedido de Prova Substitutiva",
            "Cancelamento de Pedido de Trancamento de Disciplinas em DP/AD",
            "Correção de Situação Financeira",
            "Declaração de Critério e Avaliação Acadêmica",
            "Declaração de Diploma em Confecção",
            "Histórico Escolar Digital (parcial)",
            "Inclusão de disciplinas extracurriculares no histórico",
            "Matrícula em disciplina optativa",
            "Parcelamento de Débitos",
            "Prova Substitutiva",
            "Reopções - Reopção de Curso/Campus/Turno",
            "Retificar matrícula em disciplina optativa",
            "Trancamento de Disciplinas em DP/AD",
            { label: "outros serviços...", highlight: true },
            { label: "minhas solicitações", highlight: true }
          ]
        },
        {
          label: "Informações Acadêmicas",
          items: [
            "Meu Cadastro",
            { label: "Consultas", sub: true },
            "Notas e Faltas Bimestrais",
            { label: "Médias e Exames Finais", href: "medias-exames-finais.html" },
            "Integralização Curricular",
            "Documentos Pendentes",
            { label: "Documentos Online", sub: true },
            "Atestado de Matrícula",
            "Histórico Escolar p/ Simples Conferência",
            "Contratos (2ª via)",
            "Plano de Ensino",
            "Portarias"
          ]
        },
        {
          label: "Financeiro",
          items: [
            "Posição Financeira",
            "Extrato de Conta Corrente",
            "Boleto/Pagamento Online",
            "Alterar Modalidade de Pagamento",
            "Propostas de Acordos"
          ]
        },
        {
          label: "Matrícula Online",
          items: ["Saiba Mais...", "Solicitar Matrícula"]
        },
        {
          label: "Central de Mensagens",
          items: ["Caixa de Entrada", "Mensagens Enviadas"]
        },
        {
          label: "Biblioteca",
          items: ["Consulta ao Acervo", "Minhas Reservas e Renovações", "Biblioteca Virtual"]
        }
      ],

      // Avisos de "Prezado(a) Aluno(a), fique atento às seguintes datas". Use **texto** para negrito.
      dates: ["06/07 a 24/07/2026 - Período de **matrículas** e de **inclusão no Regime de Progressão Tutelada.**"],

      downloads: [
        { label: "Protocolo de Diretrizes de Biossegurança - Atualizado em 02/04/2022" },
        { label: "Vídeo: Atenção aos cuidados para prevenção da covid-19" }
      ],

      // Página "Médias e Exames Finais" (medias-exames-finais.html).
      // O nome do aluno vem de user.name; "Data Atual" é preenchida com a data e hora do navegador.
      medias: {
        student: {
          matricula: "N145137",
          curso: "13701 CIENCIA DA COMPUTACAO",
          turma: "08/WA8968",
          grade: "2018/1",
          unidade: "PARAISO",
          situacao: "ATIVO"
        },
        // [código, disciplina, turma especial, tipo, obs, faltas(%), MS, EX, MF]
        rows: [
          ["19B1", "ATIVIDADES PRATICAS SUPERVISIO", "DP", "DP", "OK", "--", "NL", "--", "--"],
          ["328X", "ESTAGIO", "--", "GR", "OK", "--", "NL", "--", "--"],
          ["53A4", "ATIVIDADES COMPLEMENTARES", "--", "GR", "OK", "--", "RE", "--", "RE"],
          ["53A5", "ATIVIDADES PRATICAS SUPERVISIO", "DP", "DP", "OK", "--", "NL", "--", "--"],
          ["53A6", "ATIVIDADES PRATICAS SUPERVISIO", "--", "GR", "OK", "--", "NL", "--", "--"],
          ["53A7", "ESTUDOS DISCIPLINARES", "--", "GR", "DISP", "--", "NL", "--", "--"],
          ["D571", "COMPILADORES E COMPUTABILIDADE", "--", "GR", "DISP", "--", "NL", "--", "--"],
          ["J732", "TRABALHO DE CURSO I", "DP", "DP", "OK", "--", "NL", "--", "--"],
          ["J762", "DESENV DE SIST DISTRIBUIDOS", "--", "GR", "DISP", "--", "NL", "--", "--"],
          ["J772", "TRABALHO DE CURSO II", "--", "GR", "OK", "--", "NL", "--", "--"],
          ["J782", "ORIENTACAO - ESTAGIO", "--", "GR", "OK", "--", "NL", "--", "--"],
          ["J984", "QUALIDADE DE SOFTWARE", "--", "GR", "DISP", "--", "NL", "--", "--"],
          ["N264", "TOPICOS DE ATUACAO PROF - CC", "--", "GR", "DISP", "--", "NL", "--", "--"]
        ]
      },

      // Banners do carrossel (desenhados em CSS).
      slides: [
        {
          theme: "pos",
          title: "Faça Pós, faça UNIP.",
          text: "Neste ano, marque um compromisso com seu futuro profissional!",
          note: "Desconto especial para você aluno da UNIP.",
          tag: "Pós-graduação"
        },
        {
          theme: "rematricula",
          title: "Rematrícula online",
          text: "Garanta sua vaga no próximo semestre, sem sair de casa.",
          note: "Acesse o menu Matrícula Online."
        },
        {
          theme: "fies",
          title: "Novo FIES",
          text: "Financiamento estudantil com condições especiais.",
          note: "Saiba mais na Secretaria."
        }
      ]
    },

    // Página "Trabalhos Acadêmicos" (trabalhos-academicos.html).
    trabalhos: {
      maxSizeMB: 20,
      // Mensagem exibida em "Para entregar" quando não há trabalho pendente.
      emptyPending: "Aguarde a abertura da campanha de entrega.",
      emptyDone: "Nenhum trabalho entregue até o momento.",
      assignments: [
        {
          id: "tc1",
          title: "Trabalho de Conclusão de Curso 1 - TC1",
          type: "TCC",
          description: "Envie o arquivo final do seu trabalho em formato PDF."
        }
      ]
    }
  };
})();
