import { SolutionItem } from '../components/cards/SolutionCard.tsx';

export const MOCK_SOLUTIONS: SolutionItem[] = [
  {
    id: 'sol-1',
    category: 'EDUCAÇÃO',
    status: 'Piloto',
    title: 'Assistente Inteligente De Atendimento Ao Cidadão',
    organization: 'Ministério da Justiça e Segurança Pública',
    description: 'Sistema de triagem e orientação automatizada com processamento de linguagem natural e modelos LLM soberanos para atendimento a cidadãos.',
    tags: ['Processamento de Linguagem Natural', 'Python', 'PyTorch', 'Docker'],
    rating: 4.6,
    version: 'v1.3'
  },
  {
    id: 'sol-2',
    category: 'SAÚDE',
    status: 'Produção',
    title: 'Triagem Automatizada de Prontuários Clínicos',
    organization: 'Ministério da Saúde / DataSUS',
    description: 'Extração e classificação automatizada de sintomas e diagnósticos em prontuários eletrônicos com anonimização conforme LGPD.',
    tags: ['Classificação Clínica', 'BERTimbau', 'FastAPI', 'PostgreSQL'],
    rating: 4.8,
    version: 'v2.1'
  },
  {
    id: 'sol-3',
    category: 'MEIO AMBIENTE',
    status: 'Produção',
    title: 'Detecção de Desmatamento por Visão Computacional',
    organization: 'IBAMA / INPE',
    description: 'Segmentação de imagens de satélite multiespectrais em tempo quase real para alerta precoce de alterações na cobertura vegetal.',
    tags: ['Visão Computacional', 'YOLOv8', 'GeoTIFF', 'PyTorch'],
    rating: 4.9,
    version: 'v3.0'
  },
  {
    id: 'sol-4',
    category: 'GESTÃO E PLANEJAMENTO',
    status: 'Em teste',
    title: 'Análise Preditiva de Execução Orçamentária',
    organization: 'Ministério do Planejamento e Orçamento',
    description: 'Algoritmo preditivo de séries temporais para projeção de restos a pagar e risco de empenhos inexecutados.',
    tags: ['Séries Temporais', 'Scikit-Learn', 'Pandas', 'Docker'],
    rating: 4.5,
    version: 'v1.0'
  },
  {
    id: 'sol-5',
    category: 'JUSTIÇA',
    status: 'Produção',
    title: 'Classificação de Temas de Repercussão Geral',
    organization: 'Conselho Nacional de Justiça (CNJ)',
    description: 'Clusterização e vinculação de petições iniciais aos precedentes qualificados dos tribunais superiores.',
    tags: ['Jurisprudência', 'Embeddings PT-BR', 'Milvus', 'Python'],
    rating: 4.7,
    version: 'v2.4'
  },
  {
    id: 'sol-6',
    category: 'SEGURANÇA PÚBLICA',
    status: 'Piloto',
    title: 'Monitoramento Preditivo de Ocorrências e Trânsito',
    organization: 'Polícia Rodoviária Federal (PRF)',
    description: 'Mapeamento de hotspots rodoviários e alocação dinâmica de patrulhas com base em densidade temporal de sinistros.',
    tags: ['Geoprocessamento', 'Random Forest', 'Leaflet', 'FastAPI'],
    rating: 4.4,
    version: 'v1.2'
  },
  {
    id: 'sol-7',
    category: 'EDUCAÇÃO',
    status: 'Piloto',
    title: 'Recomendador Personalizado de Conteúdo Escolar',
    organization: 'Ministério da Educação / FNDE',
    description: 'Plataforma adaptativa que recomenda materiais pedagógicos abertos de acordo com o nível de proficiência em matemática e português.',
    tags: ['Sistemas de Recomendação', 'Transformers', 'Next.js', 'Redis'],
    rating: 4.6,
    version: 'v1.1'
  },
  {
    id: 'sol-8',
    category: 'GESTÃO E PLANEJAMENTO',
    status: 'Produção',
    title: 'Auditoria Automatizada de Editais e Contratos',
    organization: 'Controladoria-Geral da União (CGU)',
    description: 'Verificação automática de cláusulas restritivas à competitividade e detecção de sobrepreço em compras públicas.',
    tags: ['Auditoria', 'NER', 'Spacy', 'Elasticsearch'],
    rating: 4.9,
    version: 'v2.0'
  }
];

export const MOCK_MODELS = [
  {
    id: 'mod-1',
    name: 'BERTimbau Base PT-BR',
    author: 'NeuralMind / IBICT',
    task: 'Processamento de Linguagem Natural',
    license: 'Apache 2.0',
    parameters: '110M parâmetros',
    size: '420 MB',
    rating: 4.9,
    version: 'v2.0',
    description: 'Modelo de representação contextual bidirecional treinado inteiramente em português brasileiro (corpus brWaC).'
  },
  {
    id: 'mod-2',
    name: 'Llama-3-BR-Sovereign-8B',
    author: 'Consórcio IA Brasil / ENAP',
    task: 'Geração de Texto / LLM',
    license: 'Open Gov License',
    parameters: '8B parâmetros',
    size: '4.8 GB (Q4_K_M)',
    rating: 4.8,
    version: 'v1.2',
    description: 'Modelo fundacional ajustado e alinhado para o contexto de atos normativos, pareceres e atendimento público brasileiro.'
  },
  {
    id: 'mod-3',
    name: 'Whisper-PT-BR-Jurídico',
    author: 'CNJ / Laboratório de Inovação',
    task: 'Áudio e Transcrição de Fala',
    license: 'MIT',
    parameters: '769M parâmetros',
    size: '1.5 GB',
    rating: 4.7,
    version: 'v1.0',
    description: 'Fine-tuning do OpenAI Whisper em mais de 10.000 horas de audiências judiciais brasileiras com vocabulário jurídico especializado.'
  },
  {
    id: 'mod-4',
    name: 'YOLO-Amazon-Canopy',
    author: 'IBAMA / CPQD',
    task: 'Visão Computacional',
    license: 'GPL v3',
    parameters: '43M parâmetros',
    size: '86 MB',
    rating: 4.9,
    version: 'v3.1',
    description: 'Detector de objetos aéreos treinado para identificar maquinário ilegal e clareiras em florestas tropicais.'
  }
];

export const MOCK_DATASETS = [
  {
    id: 'dat-1',
    title: 'Corpus de Jurisprudência Unificada Brasileira (CJUB)',
    organization: 'Conselho Nacional de Justiça',
    format: 'Parquet / JSONL',
    size: '48.5 GB',
    records: '12.4 milhões de acórdãos',
    license: 'Dados Abertos Governamentais (CC0)',
    description: 'Decisões colegiadas anonimizadas dos tribunais estaduais e superiores com metadados de matérias e ramos do direito.',
    tags: ['Jurídico', 'Anonimizado', 'NLP']
  },
  {
    id: 'dat-2',
    title: 'Base de Atendimentos Fala.BR e Ouvidorias',
    organization: 'Controladoria-Geral da União (CGU)',
    format: 'CSV',
    size: '2.1 GB',
    records: '1.8 milhão de manifestações',
    license: 'Dados Abertos (CC-BY 4.0)',
    description: 'Manifestações de ouvidoria desidentificadas com rótulos de sentimento, tema e tempo de resposta.',
    tags: ['Ouvidoria', 'Cidadania', 'Classificação']
  },
  {
    id: 'dat-3',
    title: 'Catálogo de Compras Públicas e Itens Homologados',
    organization: 'Ministério da Gestão e da Inovação (MGI)',
    format: 'Parquet',
    size: '14.2 GB',
    records: '35 milhões de itens licitados',
    license: 'Domínio Público',
    description: 'Histórico consolidado do Compras.gov.br com especificações técnicas de materiais e serviços e valores praticados.',
    tags: ['Compras Públicas', 'Detecção de Anomalias', 'Tabelas']
  }
];

export const MOCK_PROBLEMS = [
  {
    id: 'prob-1',
    title: 'Excesso de tempo na triagem de recursos administrativos previdenciários',
    organization: 'INSS / Ministério da Previdência Social',
    impact: 'Alto Impacto Social',
    status: 'Demanda Prioritária',
    date: 'Publicado em 14/10/2026',
    description: 'O acúmulo de recursos administrativos gera fila de espera de até 180 dias. Necessita-se de IA para extração de requisitos e pré-análise documental.'
  },
  {
    id: 'prob-2',
    title: 'Dificuldade na tradução de normas técnicas para linguagem simples ao cidadão',
    organization: 'Ministério da Gestão e da Inovação',
    impact: 'Cidadania e Acessibilidade',
    status: 'Em Mapeamento',
    date: 'Publicado em 02/11/2026',
    description: 'Portarias e resoluções com linguagem jurídica hermética que dificultam o acesso a direitos e serviços da seguridade social.'
  },
  {
    id: 'prob-3',
    title: 'Monitoramento automatizado de focos de queimada em áreas de proteção indígena',
    organization: 'FUNAI / Ministério dos Povos Indígenas',
    impact: 'Urgência Ambiental',
    status: 'Demanda Prioritária',
    date: 'Publicado em 28/09/2026',
    description: 'Identificação em menos de 2 horas de focos de incêndio com alerta imediato a brigadistas comunitários em campo.'
  }
];

export const MOCK_CHALLENGES = [
  {
    id: 'chal-1',
    title: 'Desafio Nacional de IA para Simplificação da Linguagem Pública',
    sponsor: 'ENAP / MGI / Ministério da Justiça',
    deadline: '15 de Dezembro de 2026',
    award: 'Incubação e Implementação em Piloto Federal',
    description: 'Desenvolvimento de algoritmos abertos capazes de reescrever textos governamentais no padrão Linguagem Simples com validação de clareza.',
    status: 'Inscrições Abertas'
  },
  {
    id: 'chal-2',
    title: 'Desafio de Visão Computacional para Monitoramento de Matas Ciliares',
    sponsor: 'Agência Nacional de Águas (ANA) / MCTI',
    deadline: '30 de Janeiro de 2027',
    award: 'R$ 250.000 em bolsas de inovação e pesquisa',
    description: 'Reconhecimento automatizado da faixa de vegetação obrigatória ao longo de corpos d’água em bacias hidrográficas críticas.',
    status: 'Inscrições Abertas'
  }
];
