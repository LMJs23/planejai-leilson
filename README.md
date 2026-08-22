# Planej.ai — Educador Financeiro Inteligente

Projeto desenvolvido para o desafio da DIO **“Desenvolvendo Seu Educador Financeiro Inteligente com React e IA Generativa”**.

## O que o projeto faz

O Planej.ai recebe informações sobre renda, despesas e objetivo financeiro. Em seguida, produz um diagnóstico educativo com resumo do orçamento e um plano de ação. As simulações ficam salvas no navegador.

## Funcionalidades

- Formulário em sete etapas;
- Barra de progresso;
- Diagnóstico financeiro personalizado;
- Integração opcional com a API Gemini;
- Diagnóstico local quando não existe chave configurada;
- Tema claro e escuro;
- Histórico de simulações no `localStorage`;
- Visualização e exclusão de itens do histórico;
- Interface responsiva.

## Tecnologias

- React;
- TypeScript;
- Vite;
- Tailwind CSS;
- Lucide React;
- API Google Gemini.

## Como executar

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal, normalmente `http://localhost:5173`.

## Configurar o Gemini (opcional)

1. Copie `.env.example` e renomeie a cópia para `.env`.
2. Adicione sua chave em `VITE_GEMINI_API_KEY`.
3. Reinicie `npm run dev`.

Nunca publique o arquivo `.env`. Este projeto usa um diagnóstico local quando a chave não está configurada.

## Como testar

1. Preencha as sete etapas do formulário.
2. Gere o diagnóstico.
3. Clique no ícone de histórico no cabeçalho.
4. Abra ou exclua uma simulação salva.
5. Alterne entre os temas claro e escuro.

## Melhoria implementada

A melhoria escolhida foi uma página de histórico. Cada simulação é salva no navegador e pode ser consultada ou excluída posteriormente.

## Aprendizados

Durante o desenvolvimento, foram praticados componentes React, estados, formulários, TypeScript, armazenamento local, consumo de API, tratamento de erro e responsividade.

## Créditos

Projeto autoral inspirado no desafio e no material educacional do repositório base da Digital Innovation One.
