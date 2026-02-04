# Habit Tracker – React

Pequena aplicação em React para acompanhar hábitos diários de forma simples.

## Objetivo

Sair do mundo dos tutoriais e praticar React em um projetinho com cara de produto, mas com complexidade baixa o suficiente para um desenvolvedor júnior.

## Funcionalidades

- Adicionar novos hábitos (ex: beber água, estudar 30 min, caminhar)
- Marcar hábitos como concluídos no dia
- Remover hábitos que não fazem mais sentido
- Filtro por todos, pendentes e concluídos
- Contador de hábitos totais e concluídos
- Barra de progresso com porcentagem do dia concluída
- Persistência em `localStorage` (os dados permanecem ao recarregar a página)

## Tecnologias

- React (Vite + JavaScript)
- CSS puro para estilização
- `localStorage` para persistência simples

## Decisões de implementação

- **Componentização:** a interface foi dividida em componentes pequenos (`Header`, `HabitForm`, `HabitList`, `HabitItem`) para facilitar leitura e manutenção.
- **Estado centralizado:** a lista de hábitos fica no `App`, que repassa apenas o necessário via props.
- **Hook personalizado:** `useLocalStorage` encapsula a lógica de salvar e ler dados do `localStorage`, deixando o `App` mais limpo.
- **Early return:** funções como `handleSubmit` fazem validações simples logo no início para evitar ifs aninhados.

## Como rodar o projeto

```bash
npm install
npm run dev
```

O projeto foi criado com Vite.
