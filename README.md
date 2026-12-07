# Hamilton — Beyond the Grid

Experiência web 3D dedicada à carreira de Lewis Hamilton. O projeto começa como um showcase de um carro e foi estruturado para crescer para um catálogo de carros históricos.

## Stack

- React + TypeScript + Vite
- Three.js através de React Three Fiber
- Drei para controles e utilitários 3D
- Zustand para estado compartilhado da experiência
- GSAP para animações de interface/câmera
- ESLint + Prettier

## Requisito do modelo 3D

O app espera encontrar o modelo em:

`public/models/f1_2026_sf26.glb`

Você mencionou que o arquivo encontrado representa um carro de 2026, embora esteja nomeado `f1_2026_sf26.glb`. O projeto mantém esse caminho para aproveitar sua estrutura atual, mas recomendamos renomear o arquivo e atualizar `src/entities/car/catalog.ts` para refletir o modelo real. Não apresente um carro de 2026 como SF-25/2025.

O arquivo GLB não está incluído neste pacote. Copie seu arquivo para `public/models/`.

## Como executar

Recomendado: Node.js 20.19+ ou 22.12+.

```bash
npm install
npm run dev
```

Abra o endereço local exibido pelo Vite.

Verificações:

```bash
npm run lint
npm run build
```

## Estrutura

```text
src/
  app/                 # bootstrap, providers e composição da aplicação
  entities/car/        # domínio e catálogo dos carros
  features/showroom/   # experiência do showroom
  features/car-details/# painel de detalhes
  shared/              # componentes e utilitários reutilizáveis
  styles/              # estilos globais
```

## Como adicionar outro carro

1. Coloque o GLB em `public/models/`.
2. Adicione uma entrada em `src/entities/car/catalog.ts`.
3. Use um `id` único e o caminho absoluto a partir da pasta `public`, por exemplo `/models/mercedes-w11.glb`.
4. A seleção de carro será feita pelo catálogo; não crie uma cena separada sem necessidade.

## Arquitetura

A aplicação usa uma arquitetura feature/domain leve:

- `entities` contém tipos e dados do domínio.
- `features` contém casos de uso e interface de cada funcionalidade.
- `shared` contém infraestrutura visual e utilitários genéricos.
- `app` compõe as funcionalidades.

A ideia de Facade fica nas fronteiras das features: componentes de interface consomem hooks/facades e não precisam conhecer detalhes internos do catálogo ou do estado global.

Evite criar camadas abstratas sem necessidade. Uma nova abstração deve resolver duplicação ou proteger uma regra real do domínio.

## Convenções

- TypeScript strict; evite `any`.
- Componentes React em PascalCase.
- Hooks começam com `use`.
- IDs de carros em kebab-case.
- Dados de carros ficam no catálogo, não espalhados pela UI.
- Não coloque arquivos GLB, HDRI ou texturas grandes no Git sem avaliar tamanho e licença.
- Sempre verifique a licença e os requisitos de atribuição de assets de terceiros.
