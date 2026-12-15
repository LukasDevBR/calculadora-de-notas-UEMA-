# Calculadora de notas da UEMA

Você digita as notas que já saíram e a página mostra quanto precisa tirar nas próximas provas, por média ou na avaliação final.

**[Abrir a calculadora](https://lukasdevbr.github.io/calculadora-de-notas-UEMA-/)**

<p>
  <img src="prints/falta.png" width="49%" alt="Com 6,5 na primeira nota, a página pede 7,3 em cada uma das 2 provas que faltam">
  <img src="prints/reprovou.png" width="49%" alt="Com notas 3, 4 e 5, a página mostra Reprovado e o comentário: se lascou, até período que vem">
</p>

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
