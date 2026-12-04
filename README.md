# Documentação BBSIA — Banco Brasileiro de Soluções em IA

Portal web oficial com a documentação de produto, arquitetura de navegação, busca, Design System, decisões de telas e comparativo de componentes GOV.BR / BBSIA, seguindo o Design System do BBSIA e os padrões do Gov.br (`gov.br/ds`).

## Estrutura da documentação

1. **Produto, públicos e escopo** — contexto, públicos, proposta de valor, inventário do acervo e limites do serviço.
2. **Arquitetura e navegação** — mapa do portal, rotas, camadas de orientação, fluxos e participação.
3. **Busca, catálogo e detalhes** — superfícies de busca, fluxos de descoberta, filtros, fichas e estados.
4. **Design System** — fundamentos GOV.BR + BBSIA, tokens semânticos Light/Dark, tipografia Rawline e amostras.
5. **Telas e decisões de design** — leitura do handoff de telas, variações, riscos de conteúdo, contrato de aceite e mascotes/ilustrações.
6. **Componentes BBSIA e GOV.BR** — pranchas comparativas claro/escuro e matriz de extensões, adaptações e variantes.

## Tecnologias

- React 18 + TypeScript
- Vite 6
- Tailwind CSS
- Lucide React

## Como executar localmente

```bash
npm install
npm run dev
```

O servidor será iniciado em `http://localhost:3000/`.

### Build de produção

```bash
npm run build
npm run preview
```
