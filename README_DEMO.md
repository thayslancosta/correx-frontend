# CorreX - versao frontend demo

Esta pasta e uma copia do aplicativo somente com frontend.

Nao ha backend nesta versao. As telas usam dados de demonstracao salvos no `localStorage` do navegador, por isso login, dashboard, alunos, turmas, criterios, envio de redacao e revisao funcionam para apresentacao sem servidor Java/API.

## Como rodar

```bash
npm install
npm run dev
```

Depois abra o endereco mostrado pelo Vite, normalmente:

```text
http://127.0.0.1:5173/
```

Qualquer e-mail e senha entram no modo demonstracao.

## Dados da demo

Os dados ficam no navegador. Para voltar ao estado inicial, limpe o `localStorage` do site no navegador ou rode:

```js
localStorage.removeItem('correx-demo-data')
localStorage.removeItem('token')
localStorage.removeItem('user')
```
