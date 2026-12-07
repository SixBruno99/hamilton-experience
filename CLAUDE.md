# Instruções do projeto — Hamilton Beyond the Grid

## Objetivo

Construir uma experiência web 3D de alta qualidade dedicada à carreira de Lewis Hamilton, começando por um showcase de um carro e evoluindo para um catálogo de carros históricos.

## Stack obrigatória

React, TypeScript strict, Vite, Three.js via React Three Fiber, Drei, Zustand e GSAP. Não migre para Angular, Next.js ou Three.js imperativo puro sem uma justificativa técnica explícita e aprovação do usuário.

## Antes de alterar código

1. Leia este arquivo e os arquivos relevantes em `src/`.
2. Leia a skill aplicável em `.claude/skills/`.
3. Entenda o fluxo atual antes de criar novas abstrações.
4. Faça mudanças pequenas, coerentes e verificáveis.

## Arquitetura

- `app`: composição e inicialização.
- `entities`: conceitos e dados do domínio (carro, equipe, temporada).
- `features`: funcionalidades verticais (showroom, seleção, detalhes).
- `shared`: componentes/utilitários realmente reutilizáveis.
- Estado global somente quando compartilhado entre partes distantes da árvore.
- Zustand é o store; componentes devem consumir seletores pequenos.
- Catálogo de carros é a fonte de verdade para metadados e caminhos dos modelos.
- Não espalhe nomes, temporadas, caminhos GLB ou cores de carros em componentes.

## Regras Three.js / React Three Fiber

- Prefira componentes declarativos R3F (`mesh`, `group`, `primitive`) a manipulação imperativa do DOM.
- Use `useFrame` apenas para animação por frame; não chame `setState` do React a cada frame.
- Carregue modelos com `useGLTF`/Drei e trate loading e erro.
- Não duplique Canvas. Deve existir um Canvas principal por experiência 3D.
- Não crie geometrias/materiais novos em cada render; use `useMemo` quando necessário.
- Considere `dispose`, memória de GPU e tamanho dos assets.
- Não assuma escala, orientação ou origem do GLB: inspecione e ajuste por configuração.
- Não altere arquivos GLB originais automaticamente.

## Qualidade

- A experiência deve funcionar em desktop e ter fallback responsivo.
- Respeite `prefers-reduced-motion`.
- Evite efeitos pesados por padrão; qualidade visual deve ser equilibrada com FPS.
- Estados de carregamento, erro e ausência de modelo devem ser explícitos.
- Não invente dados técnicos ou históricos sobre carros/pilotos. Marque conteúdo não verificado como pendente.
- Verifique licenças de modelos, texturas, HDRIs, fontes e sons antes de publicar.

## Forma de trabalhar

- Explique brevemente o que será feito antes de mudanças grandes.
- Não substitua arquivos inteiros sem necessidade.
- Não instale bibliotecas adicionais sem explicar por que são necessárias.
- Ao terminar uma tarefa, liste arquivos alterados e comandos de validação executados.
- Se um comando falhar, informe o erro; não diga que a build passou sem executá-la.

## UX e identidade

O projeto ainda não tem identidade visual aprovada. Não tome decisões irreversíveis de branding. Use uma base visual temporária e mantenha cores, textos e configurações em locais fáceis de alterar.
