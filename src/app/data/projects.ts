import { Project } from '../models/project.model';

export const PROJECTS = [
  {
    title: 'Employee Manager System' as const,
    shortDescription:
      'Sistema full-stack para gerenciamento de funcionários, desenvolvido com ASP.NET Core, Angular e SQL Server.',
    detailedDescription:
      'Projeto full-stack criado para praticar desenvolvimento de sistemas corporativos com backend em ASP.NET Core, frontend em Angular e persistência de dados em SQL Server. O foco principal foi consolidar operações CRUD, integração entre camadas e organização do código.',
    highlights: [
      'API REST desenvolvida com ASP.NET Core',
      'Frontend em Angular consumindo dados do backend',
      'Persistência em banco relacional SQL Server',
      'Operações CRUD para gerenciamento de funcionários'
    ],
    technologies: ['ASP.NET Core', 'Angular', 'SQL Server'],
    images: [
      {
        src: 'images/projects/employee-manager/01.png',
        alt: 'Tela do Employee Manager System'
      },
      {
        src: 'images/projects/employee-manager/02.png',
        alt: 'Tela Create Employee do Employee Manager System'
      },
      {
        src: 'images/projects/employee-manager/03.png',
        alt: 'Tela Edit Employee do Employee Manager System'
      },
      {
        src: 'images/projects/employee-manager/04.png',
        alt: 'Tela SWAGGER API do Employee Manager System'
      },
      {
        src: 'images/projects/employee-manager/05.png',
        alt: 'Tela MS SQL Server do Employee Manager System'
      }

    ],
    repositoryUrl: 'https://github.com/MorriganDM/employee-manager-system'
  },
  {
    title: 'Ponto Cego 2.0' as const,
    shortDescription:
      'Plataforma editorial bilíngue com site em Angular e uma redação própria para editar, traduzir e publicar artigos.',
    detailedDescription:
      'Desenvolvi a versão 2.0 do Ponto Cego, blog sobre tecnologia, direito e sociedade. A equipe pode editar um artigo e conferir a prévia sem alterar o texto que os leitores veem. A migração definitiva do acervo do Sanity ainda está em validação.',
    highlights: [
      'Angular renderiza as páginas públicas no servidor e a área de edição no navegador',
      'API em C# e ASP.NET Core 10 com salvamento automático de rascunhos, histórico e restauração de revisões',
      'Publicação em uma transação do EF Core com SQLite para preservar a versão anterior em caso de falha',
      'Acesso à redação via Google e OpenID Connect, com autorização na API e proteção contra CSRF',
      'Caddy como proxy reverso para a API e o servidor de renderização do Angular',
      'Testes com xUnit para publicação e isolamento de rascunhos e com Vitest para conflitos de edição'
    ],
    technologies: ['C#', 'ASP.NET Core', 'Angular SSR', 'TypeScript', 'EF Core', 'SQLite', 'Caddy', 'xUnit', 'Vitest'],
    images: [
      {
        src: 'images/projects/ponto-cego/inicio.webp',
        alt: 'Página inicial do Ponto Cego com a chamada “Tecnologia nunca é neutra”'
      },
      {
        src: 'images/projects/ponto-cego/artigos.webp',
        alt: 'Arquivo de artigos com busca, filtro por tema e ordenação por data'
      },
      {
        src: 'images/projects/ponto-cego/artigo-mobile.webp',
        alt: 'Artigo “Onde mora a memória digital” na tela de um celular'
      },
      {
        src: 'images/projects/ponto-cego/gerenciamento-artigos.webp',
        alt: 'Painel da redação com filtros e artigos em português e inglês'
      },
      {
        src: 'images/projects/ponto-cego/editor-desktop.webp',
        alt: 'Editor de artigos com campos de título, resumo, tema e imagem de capa'
      },
      {
        src: 'images/projects/ponto-cego/historico-desktop.webp',
        alt: 'Histórico de revisões com opções para consultar versões anteriores'
      },
      {
        src: 'images/projects/ponto-cego/traducoes.webp',
        alt: 'Painel de traduções com artigos vinculados e traduções pendentes'
      }
    ],
    repositoryUrl: 'https://github.com/MorriganDM/ponto-cego',
    liveUrl: 'https://ponto-cego-v2-production.up.railway.app/',
    isPrivate: true
  },
  {
    title: 'CarolinaCordeiro.Art' as const,
    shortDescription:
      'Galeria interativa em Angular com um painel para a artista organizar o acervo, publicar obras e escolher destaques.',
    detailedDescription:
      'Desenvolvi um portfólio em que visitantes podem inclinar a moldura e ampliar a imagem para examinar os detalhes de cada obra. No painel privado, a artista edita as fichas e decide o que aparece na galeria. A API restringe o acesso às imagens de obras ainda não publicadas.',
    highlights: [
      'Moldura interativa em Angular com suporte a mouse, toque e teclado',
      'API em C# e ASP.NET Core 10 organizada por funcionalidades, com EF Core e SQLite para os dados do acervo',
      'Login com Google via OpenID Connect e autorização restrita à artista pelo ASP.NET Core Identity',
      'Validação de formato, tamanho e dimensões das imagens com SkiaSharp antes do armazenamento',
      'Build em múltiplos estágios com Docker e volume persistente para o banco e as imagens',
      'Testes com xUnit para acesso a imagens privadas e com Vitest para gestos e edição de obras'
    ],
    technologies: ['C#', 'ASP.NET Core', 'Angular', 'TypeScript', 'EF Core', 'SQLite', 'SkiaSharp', 'Docker', 'xUnit', 'Vitest'],
    images: [
      {
        src: 'images/projects/carolina-cordeiro-art/inicio.webp',
        alt: 'Página inicial da galeria com a obra Johanna em destaque'
      },
      {
        src: 'images/projects/carolina-cordeiro-art/galeria.webp',
        alt: 'Galeria com a obra emoldurada e link para a ficha de Johanna'
      },
      {
        src: 'images/projects/carolina-cordeiro-art/3d.webp',
        alt: 'Ficha de Johanna com a moldura inclinada em perspectiva'
      },
      {
        src: 'images/projects/carolina-cordeiro-art/mobile-obra.webp',
        alt: 'Ficha de Johanna no celular com opção de ampliar a obra'
      },
      {
        src: 'images/projects/carolina-cordeiro-art/painel.webp',
        alt: 'Painel da artista com a lista de obras e ações de cadastro e edição'
      },
      {
        src: 'images/projects/carolina-cordeiro-art/editor.webp',
        alt: 'Formulário de edição com prévia da imagem, técnica, categoria e opções de publicação'
      }
    ],
    liveUrl: 'https://carolinacordeiro-art.up.railway.app/',
    isPrivate: true
  },
  {
    title: 'Service Orders App' as const,
    shortDescription:
      'Sistema full stack de ordens de serviço com Flutter, FastAPI, PostgreSQL e Docker.',
    detailedDescription:
      'Mini sistema corporativo de ordens de serviço desenvolvido como estudo full stack. Possui backend em FastAPI com PostgreSQL, API REST documentada com Swagger, frontend em Flutter, filtros por status, cadastro, edição, detalhes, atualização de status, exclusão segura e execução com Docker Compose.',
    highlights: [
      'Frontend em Flutter com listagem, filtros, formulários e detalhes',
      'API REST em FastAPI documentada com Swagger/OpenAPI',
      'Persistência com PostgreSQL, SQLAlchemy e validação com Pydantic',
      'Controle de exclusão permitido apenas para ordens concluídas ou canceladas',
      'Ambiente de execução opcional com Docker Compose'
    ],
    technologies: [
      'Flutter',
      'Dart',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Pydantic',
      'Docker',
      'Docker Compose',
      'API REST',
      'Swagger/OpenAPI'
    ],
    images: [
      {
        src: 'images/projects/service-orders/flutter-list.png',
        alt: 'Listagem de ordens de serviço no aplicativo Flutter'
      },
      {
        src: 'images/projects/service-orders/create-order.png',
        alt: 'Cadastro de ordem de serviço'
      },
      {
        src: 'images/projects/service-orders/edit-order.png',
        alt: 'Edição de ordem de serviço'
      },
      {
        src: 'images/projects/service-orders/details-dialog.png',
        alt: 'Modal de detalhes de uma ordem de serviço'
      },
      {
        src: 'images/projects/service-orders/delete-confirmation.png',
        alt: 'Confirmação de exclusão de ordem de serviço'
      },
      {
        src: 'images/projects/service-orders/swagger.png',
        alt: 'Documentação Swagger da API REST'
      }
    ],
    repositoryUrl: 'https://github.com/MorriganDM/service-order-app'
  },
  {
    title: 'Sistema de Combate com Cartas' as const,
    shortDescription:
      'Projeto freelance privado em Unity/C# com sistemas de gameplay, efeitos configuráveis, passivas, UI e ScriptableObjects.',
    detailedDescription:
      'Projeto freelance privado desenvolvido em Unity e C#, voltado para um sistema de combate baseado em cartas. Atuei na implementação e ajuste de mecânicas de gameplay, efeitos configuráveis, passivas, regras de combate, interface e correção de bugs.',
    highlights: [
      'Sistema de efeitos configuráveis com ScriptableObjects',
      'Implementação de passivas e regras de combate',
      'Correção de bugs em fluxo de batalha e interface',
      'Comunicação direta com cliente para validação de entregas'
    ],
    technologies: ['Unity', 'C#', 'ScriptableObjects'],
    images: [
      {
        src: 'images/projects/unity-card-combat/01.png',
        alt: 'Sistema configurável no Inspector da Unity'
      },
      {
        src: 'images/projects/unity-card-combat/02.png',
        alt: 'Sistema configurável no Inspector da Unity'
      },
      {
        src: 'images/projects/unity-card-combat/03.png',
        alt: 'Sistema configurável no Inspector da Unity'
      },
      {
        src: 'images/projects/unity-card-combat/04.png',
        alt: 'Sistema configurável no Inspector da Unity'
      },
      {
        src: 'images/projects/unity-card-combat/05.png',
        alt: 'Sistema configurável no Inspector da Unity'
      },
      {
        src: 'images/projects/unity-card-combat/06.png',
        alt: 'Sistema configurável no Inspector da Unity'
      },
      {
        src: 'images/projects/unity-card-combat/07.png',
        alt: 'Sistema configurável no Inspector da Unity'
      }
    ],
    isPrivate: true
  },
  {
    title: 'Currency Converter WPF' as const,
    shortDescription:
      'Aplicação desktop em C# e WPF para conversão de moedas utilizando consumo de API externa.',
    detailedDescription:
      'Aplicação desktop criada para praticar desenvolvimento em C#, WPF, requisições HTTP e consumo de dados externos. O projeto realiza conversão de moedas a partir de informações obtidas por uma API externa.',
    highlights: [
      'Interface desktop desenvolvida com WPF',
      'Consumo de API externa',
      'Tratamento e exibição de dados retornados pela API',
      'Organização da lógica de conversão em C#'
    ],
    technologies: ['C#', 'WPF', 'API REST'],
    images: [
      {
        src: 'images/projects/currency-converter/01.png',
        alt: 'Tela do Currency Converter WPF'
      },
      {
        src: 'images/projects/currency-converter/02.png',
        alt: 'Tela do Currency Converter WPF com dropdown aberto'
      }
    ],
    repositoryUrl: 'https://github.com/MorriganDM/currency-converter-wpf'
  },
  {
    title: 'Portfolio Website' as const,
    shortDescription:
      'Site pessoal e portfólio de projetos desenvolvido em Angular.',
    detailedDescription:
      'Site pessoal desenvolvido em Angular para apresentar projetos, tecnologias, trajetória profissional e links de contato. O projeto centraliza meu portfólio e também serve como exercício prático de frontend, componentização, organização de dados e manutenção de uma aplicação web pessoal.',
    highlights: [
      'Interface responsiva construída com Angular e TypeScript',
      'Cards de projetos com carrossel de imagens e visualização detalhada',
      'Organização de conteúdo em componentes e dados reutilizáveis',
      'Versionamento e publicação do código com Git e GitHub'
    ],
    technologies: ['Angular', 'TypeScript', 'HTML', 'CSS', 'Git', 'GitHub'],
    images: [
      {
        src: 'images/projects/portfolio/PP1.png',
        alt: 'Apresentação de Pedro Nascimento com destaque para sua atuação na PrintPress Soluções'
      },
      {
        src: 'images/projects/portfolio/PP2.png',
        alt: 'Trajetória profissional na PrintPress Soluções e em Unity/C#, com formação, idiomas e estudos'
      },
      {
        src: 'images/projects/portfolio/PP3.png',
        alt: 'Categorias de habilidades: backend, APIs e dados, web e mobile, jogos, infraestrutura e ferramentas'
      },
      {
        src: 'images/projects/portfolio/PP4.png',
        alt: 'Cards e carrosséis de Ponto Cego, Service Orders App e Employee Manager System'
      },
      {
        src: 'images/projects/portfolio/PP5.png',
        alt: 'Seção de contato com links para GitHub, LinkedIn e e-mail'
      }
    ],
    repositoryUrl: 'https://github.com/MorriganDM/pedro-portfolio.git'
  }
] satisfies Project[];
