# AZAI Digital Studio

<div align="center">

**Site institucional, portfolio e demonstracoes de projetos digitais.**

![Status](https://img.shields.io/badge/status-publicado-209e3e)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)

[**Acessar site publicado**](https://razielempty.github.io/azai-digital-studio-primeiro-site/)

</div>

---

## Sobre o projeto

Este repositorio contem o primeiro site da **AZAI Digital Studio**, uma
experiencia digital voltada para apresentacao de servicos de criacao de sites,
e-commerce e landing pages.

O projeto foi construido como demonstracao responsiva e inclui exemplos
visuais de sites institucionais e lojas virtuais.

## Recursos

- Interface responsiva para celular, tablet e desktop
- Selecao de idioma entre portugues e ingles
- Menu e navegacao adaptados para dispositivos moveis
- Demonstracoes de projetos de arquitetura e e-commerce
- Secoes de servicos, processo, duvidas e contato
- Formulário com validação de campos e telefone internacional, confirmação real do serviço e opt-in opcional de marketing pelo WhatsApp
- Demonstrações com imagens conceituais geradas para este projeto; não representam clientes ou produtos reais
- Sacola e busca de produtos demonstrativas, sem pagamento real
- Animacoes com Framer Motion
- Deploy automatico com GitHub Pages

## Tecnologias

| Tecnologia | Utilizacao |
| --- | --- |
| React | Interface e componentes |
| TypeScript | Tipagem e seguranca |
| Vite | Desenvolvimento e build |
| Framer Motion | Animacoes e transicoes |
| GitHub Actions | Deploy automatico |
| GitHub Pages | Hospedagem publica |

## Executar localmente

### Requisitos

- Node.js 22.13 ou superior (22 LTS recomendado)
- npm

### Comandos

```powershell
npm ci
npm run dev
```

A URL local sera exibida no terminal, normalmente em:

```text
http://localhost:5173
```

### Gerar versao de producao

```powershell
npm test
npm run build
npm run preview
```

## Estrutura principal

```text
src/
  App.tsx
  main.tsx
  styles.css
  contact.ts
tests/
  contact.test.mjs

public/
  favicon.svg
  azai-logo.png
  portfolio/          # WebP otimizados dos conceitos

.github/
  workflows/deploy.yml
  workflows/ci.yml
```

## Formulário e privacidade

O site usa FormSubmit para solicitações de orçamento, com envio para o e-mail
comercial existente. O formulário só mostra sucesso quando a API confirma a
aceitação; a entrega final à caixa de entrada depende do serviço. Antes da
publicação, realize um envio de teste autorizado e confirme que a caixa de
entrada está ativada.

O opt-in de mensagens comerciais via WhatsApp é opcional e desmarcado por padrão.
A solicitação registra a resposta, texto mostrado e data/hora; não envia
mensagens pelo WhatsApp nem integra automaticamente a fila de prospecção.
Antes de usar um opt-in, confirme o registro e a ausência de revogação.
A AZAI deve disponibilizar sua política de privacidade e manter um processo
de atendimento de pedidos de retirada do consentimento.

O portfólio apresenta conceitos: as imagens foram geradas para ilustração e
não são fotografias de projetos executados nem produtos em comercialização.

## Direitos e licenca

Este projeto e propriedade exclusiva de **Raziel Macedo**.

O uso, copia, modificacao ou distribuicao nao autorizada nao e permitido.
Consulte [LICENSE.txt](./LICENSE.txt) para obter os termos completos.

## Studio Flow — portal colaborativo

A terceira demonstração (`#portal`) simula a operação de um studio de beleza: agenda, cadastro de clientes fictícios, catálogo de serviços editável, indicadores financeiros e regras de automação. O modo cliente cria reservas simuladas no mesmo estado do portal da equipe, com verificação de conflito de horários e ações de confirmação, conclusão e cancelamento. Não usa dados reais, autenticação, banco de dados ou serviços externos; as alterações existem apenas durante a sessão da demonstração.
