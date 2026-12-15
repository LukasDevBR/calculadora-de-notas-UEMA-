# Calculadora de notas da UEMA

Você digita as notas que já saíram e a página mostra quanto precisa tirar nas próximas provas, por média ou na avaliação final.

Feita com HTML, CSS e JavaScript, sem bibliotecas. As notas não saem do navegador.

## Regras usadas

| Situação | Regra |
|---|---|
| Aprovado por média | Média das três notas igual ou maior que 7,0 |
| Avaliação final | Média de 5,0 até menos de 7,0 |
| Aprovado na final | (média + final) ÷ 2 igual ou maior que 5,0 |
| Reprovado | Média abaixo de 5,0 |

Elas vêm do [Regimento dos Cursos de Graduação](https://www.prog.uema.br/wp-content/uploads/2024/08/Regimento-dos-Cursos-UEMA.pdf) (Resolução 1816/2024-CEPE/UEMA), artigos 118 a 123. A frequência mínima de 75% não entra na conta.

O projeto não tem vínculo oficial com a UEMA.

## Como rodar

Abra o `index.html` no navegador. Para rodar os testes, com Node.js 18 ou mais novo:

```bash
node --test
```
