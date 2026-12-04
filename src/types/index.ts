export interface ScreenDefinition {
  id: string;
  name: string;
  section: string;
  sectionId: string;
  nodeId: string;
  dimensions: string;
  description: string;
  variant?: string;
}

export const ALL_SCREENS: ScreenDefinition[] = [
  // 1. Home
  {
    id: 'home-inicio',
    name: 'Início (Home)',
    section: 'Home',
    sectionId: '6850:136839',
    nodeId: '8391:260721',
    dimensions: '1280 x 4282',
    description: 'Página inicial com Hero, Big Numbers, Soluções em destaque, Sobre o projeto, Valores, Guia de submissão e Parceiros.'
  },
  // 2. Recursos
  {
    id: 'recursos-lista',
    name: 'Recursos Reutilizáveis (Lista)',
    section: 'Recursos',
    sectionId: '6308:141001',
    nodeId: '6308:139908',
    dimensions: '1280 x 1936',
    description: 'Catálogo de recursos em exibição linear detalhada (Lista) com tags, notas de avaliação e paginação.',
    variant: 'Lista'
  },
  {
    id: 'recursos-cards',
    name: 'Recursos Reutilizáveis (Cards/Grade)',
    section: 'Recursos',
    sectionId: '6308:141001',
    nodeId: '8275:203137',
    dimensions: '1280 x 1701',
    description: 'Catálogo de recursos em exibição de grade com cards compactos.',
    variant: 'Cards'
  },
  {
    id: 'recursos-aberto',
    name: 'Recurso - Detalhes (Aberto)',
    section: 'Recursos',
    sectionId: '6308:141001',
    nodeId: '7152:145460',
    dimensions: '1280 x 1806',
    description: 'Tela interna detalhada de um recurso reutilizável (requisitos, licença, documentação, repositório).'
  },
  // 3. Modelos
  {
    id: 'modelos-v1',
    name: 'Modelos de IA Abertos (v1)',
    section: 'Modelos',
    sectionId: '6308:141092',
    nodeId: '8312:217692',
    dimensions: '1280 x 1863',
    description: 'Catálogo de modelos fundacionais e especializados treinados em português/dados públicos.',
    variant: 'v1'
  },
  {
    id: 'modelos-v2',
    name: 'Modelos de IA Abertos (v2)',
    section: 'Modelos',
    sectionId: '6308:141092',
    nodeId: '9142:139990',
    dimensions: '1280 x 1827',
    description: 'Variação refinada do catálogo de modelos abertos com filtros avançados de tarefas NLP/Visão.',
    variant: 'v2'
  },
  {
    id: 'modelos-aberto',
    name: 'Modelo - Detalhes (Aberto)',
    section: 'Modelos',
    sectionId: '6308:141092',
    nodeId: '7152:144128',
    dimensions: '1280 x 2135',
    description: 'Detalhes técnicos do modelo: pesos, benchmarks, prompt de inferência e código de integração.'
  },
  // 4. Soluções de IA
  {
    id: 'solucoes-busca-v1',
    name: 'Busca de Soluções por Problema (v1)',
    section: 'Soluções de IA',
    sectionId: '6410:56040',
    nodeId: '7152:145847',
    dimensions: '1280 x 2272',
    description: 'Busca orientada ao problema público do gestor, recomendando soluções compatíveis.',
    variant: 'v1'
  },
  {
    id: 'solucoes-busca-v2',
    name: 'Busca de Soluções por Problema (v2)',
    section: 'Soluções de IA',
    sectionId: '6410:56040',
    nodeId: '9165:146953',
    dimensions: '1280 x 2352',
    description: 'Variação avançada com ranking de compatibilidade, maturidade e chips temáticos.',
    variant: 'v2'
  },
  {
    id: 'solucoes-aberto',
    name: 'Solução - Detalhes (Aberto)',
    section: 'Soluções de IA',
    sectionId: '6410:56040',
    nodeId: '6850:136840',
    dimensions: '1280 x 1853',
    description: 'Ficha completa da solução com caso de sucesso, órgão implementador, impacto gerado e contato.'
  },
  // 5. Submeter solução (Wizard)
  {
    id: 'submeter-etapa-1',
    name: 'Submeter Solução - 1. Identificação',
    section: 'Submeter solução',
    sectionId: '7183:158860',
    nodeId: '7183:158861',
    dimensions: '1280 x 1608',
    description: 'Etapa 1 do formulário de submissão: dados do responsável institucional e órgão.'
  },
  {
    id: 'submeter-etapa-2',
    name: 'Submeter Solução - 2. Uso e Soberania',
    section: 'Submeter solução',
    sectionId: '7183:158860',
    nodeId: '7183:158870',
    dimensions: '1280 x 2019',
    description: 'Etapa 2 do formulário: soberania de dados, governança, custos e dependências de nuvem.'
  },
  {
    id: 'submeter-etapa-3',
    name: 'Submeter Solução - 3. Compartilhamento',
    section: 'Submeter solução',
    sectionId: '7183:158860',
    nodeId: '7183:158879',
    dimensions: '1280 x 1725',
    description: 'Etapa 3: repositório de código, licença de software público e documentação de API.'
  },
  {
    id: 'submeter-etapa-4',
    name: 'Submeter Solução - 4. Solução',
    section: 'Submeter solução',
    sectionId: '7183:158860',
    nodeId: '7183:158897',
    dimensions: '1280 x 1794',
    description: 'Etapa 4: descrição do problema, modelo utilizado, pipeline de IA e métricas de desempenho.'
  },
  {
    id: 'submeter-etapa-5',
    name: 'Submeter Solução - 5. Instruções',
    section: 'Submeter solução',
    sectionId: '7183:158860',
    nodeId: '7183:158906',
    dimensions: '1280 x 1812',
    description: 'Etapa 5: guia passo a passo para replicação em outro órgão e suporte oferecido.'
  },
  {
    id: 'submeter-revisao',
    name: 'Submeter Solução - Revisar Informações',
    section: 'Submeter solução',
    sectionId: '7183:158860',
    nodeId: '8312:212192',
    dimensions: '1280 x 3038',
    description: 'Tela de revisão final com todos os blocos preenchidos prontos para confirmação.'
  },
  {
    id: 'submeter-revisao-aberto',
    name: 'Submeter Solução - Revisão Expandida',
    section: 'Submeter solução',
    sectionId: '7183:158860',
    nodeId: '8312:211955',
    dimensions: '1280 x 3984',
    description: 'Visão expandida de todos os tópicos de revisão com detalhamento aberto de campos.'
  },
  // 6. Dados
  {
    id: 'dados-catalogo',
    name: 'Dados para IA (Catálogo)',
    section: 'Dados',
    sectionId: '7183:160555',
    nodeId: '7183:160579',
    dimensions: '1280 x 2177',
    description: 'Bases de dados públicas e datasets curados para treino e avaliação de modelos.'
  },
  {
    id: 'dados-aberto',
    name: 'Dados - Detalhes (Aberto)',
    section: 'Dados',
    sectionId: '7183:160555',
    nodeId: '7183:160556',
    dimensions: '1280 x 2460',
    description: 'Ficha técnica do dataset com metadados, conformidade LGPD, tamanho e links de download.'
  },
  {
    id: 'dados-overlay',
    name: 'Overlay - Campo Volátil (Dados)',
    section: 'Dados',
    sectionId: '7183:160555',
    nodeId: '7230:125759',
    dimensions: '330 x 107',
    description: 'Tooltip/popover de explicação sobre campos voláteis e atualização frequente de dados.'
  },
  // 7. Busca
  {
    id: 'busca-v1',
    name: 'Busca no Banco Geral (v1)',
    section: 'Busca',
    sectionId: '8873:56258',
    nodeId: '8873:56259',
    dimensions: '1280 x 2463',
    description: 'Mecanismo de busca global unificada com abas de categoria e filtros facetados laterais.',
    variant: 'v1'
  },
  {
    id: 'busca-v2',
    name: 'Busca no Banco Geral (v2)',
    section: 'Busca',
    sectionId: '8873:56258',
    nodeId: '8873:56385',
    dimensions: '1280 x 1317',
    description: 'Versão focada de busca com auto-complete rápido e visualização limpa.',
    variant: 'v2'
  },
  // 8. Judiciário
  {
    id: 'judiciario-v1',
    name: 'IA no Judiciário (v1)',
    section: 'Judiciário',
    sectionId: '8873:57712',
    nodeId: '8873:56398',
    dimensions: '1280 x 2150',
    description: 'Hub especializado de soluções de IA aplicadas a tribunais e ao sistema de Justiça.',
    variant: 'v1'
  },
  {
    id: 'judiciario-v2',
    name: 'IA no Judiciário (v2)',
    section: 'Judiciário',
    sectionId: '8873:57712',
    nodeId: '9227:158856',
    dimensions: '1280 x 1959',
    description: 'Variação com mapa de tribunais e casos de jurisprudência e triagem automatizada.',
    variant: 'v2'
  },
  // 9. Números do banco
  {
    id: 'numeros-banco',
    name: 'Números do Banco (Dashboard)',
    section: 'Números do banco',
    sectionId: '8887:41733',
    nodeId: '8887:41734',
    dimensions: '1280 x 2704',
    description: 'Dashboard analítico com métricas de adesão, horas economizadas e cobertura geográfica.'
  },
  // 10. Desafios públicos
  {
    id: 'desafios-publicos',
    name: 'Desafios Públicos',
    section: 'Desafios públicos',
    sectionId: '9096:53400',
    nodeId: '9096:53401',
    dimensions: '1280 x 2227',
    description: 'Desafios abertos lançados por órgãos federais em busca de soluções de inteligência artificial.'
  },
  // 11. Problemas públicos
  {
    id: 'problemas-publicos-v1',
    name: 'Problemas Públicos Mapeados (v1)',
    section: 'Problemas publicos',
    sectionId: '9096:53453',
    nodeId: '9096:53454',
    dimensions: '1280 x 2031',
    description: 'Catálogo de dores e gargalos mapeados na administração pública aguardando tecnologia.',
    variant: 'v1'
  },
  {
    id: 'problemas-publicos-v2',
    name: 'Problemas Públicos Mapeados (v2)',
    section: 'Problemas publicos',
    sectionId: '9096:53453',
    nodeId: '9206:150646',
    dimensions: '1280 x 2070',
    description: 'Variação em formato de cards de prioridade e nível de impacto social.',
    variant: 'v2'
  },
  // 12. Desafios e problemas
  {
    id: 'desafios-problemas-hub',
    name: 'Hub: Desafios e Problemas',
    section: 'Desafios e problemas',
    sectionId: '8472:129516',
    nodeId: '8472:129255',
    dimensions: '1280 x 2063',
    description: 'Tela introdutória e explicativa do ecossistema de matching entre desafios e problemas.'
  },
  // 13. Inscrever problema
  {
    id: 'inscrever-problema',
    name: 'Formulário: Inscrever um Problema',
    section: 'Inscrever problema',
    sectionId: '8354:164315',
    nodeId: '8354:164006',
    dimensions: '1280 x 2379',
    description: 'Formulário para servidores públicos cadastrarem uma demanda ou problema da sua instituição.'
  },
  // 14. Voluntário formulário
  {
    id: 'voluntario-formulario',
    name: 'Formulário: Seja Voluntário(a)',
    section: 'Voluntário formulário',
    sectionId: '8738:214367',
    nodeId: '9200:62696',
    dimensions: '1280 x 3017',
    description: 'Inscrição para pesquisadores, programadores e especialistas voluntários apoiarem o BBSIA.'
  },
  {
    id: 'voluntario-modal',
    name: 'Modal / Termo de Voluntariado',
    section: 'Voluntário formulário',
    sectionId: '8738:214367',
    nodeId: '8738:214698',
    dimensions: '457 x 706',
    description: 'Modal de confirmação e adesão às diretrizes do programa de voluntariado cívico.'
  },
  // 15. Aviso de privacidade
  {
    id: 'aviso-privacidade',
    name: 'Aviso de Privacidade e Termos',
    section: 'Aviso de privacidade',
    sectionId: '8354:164688',
    nodeId: '8354:164477',
    dimensions: '1280 x 1929',
    description: 'Texto legal oficial de política de privacidade, LGPD e governança pública de dados.'
  },
  // 16. Tela de sucesso
  {
    id: 'feedback-sucesso',
    name: 'Tela de Sucesso',
    section: 'Tela de sucesso',
    sectionId: '8319:159520',
    nodeId: '8319:159521',
    dimensions: '1280 x 1259',
    description: 'Feedback de submissão concluída com Arara Azul comemorando e botões de ação.'
  },
  // 17. Tela de erro
  {
    id: 'feedback-erro',
    name: 'Tela de Erro (404/500)',
    section: 'Tela de erro',
    sectionId: '8354:166295',
    nodeId: '8354:166296',
    dimensions: '1280 x 1227',
    description: 'Página de erro amigável com mensagem institucional e direcionamento para início.'
  },
  // 18. Tela de carregamento
  {
    id: 'feedback-carregando',
    name: 'Tela de Carregamento',
    section: 'Tela de carregamento',
    sectionId: '8391:261447',
    nodeId: '8391:261289',
    dimensions: '1280 x 1259',
    description: 'Estado de loading com spinner temático, mensagem de busca e skeletons.'
  }
];
