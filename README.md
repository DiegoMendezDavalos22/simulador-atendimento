# Fila em foco

Simulador de capacidade de atendimento em HTML, CSS e JavaScript. Compare a composição de duas equipes mantendo iguais a demanda, as horas úteis e o tempo médio por chamado.

![Captura da demonstração](docs/demo.png)

## Experimente

[Abrir demonstração](https://diegomendezdavalos22.github.io/simulador-atendimento/)

O cenário inicial parte de 68 chamados em aberto e recebe mais 30 a cada dia útil. Com cinco horas diárias por pessoa e 25 minutos por chamado, uma equipe de três pessoas pode resolver 36 chamados ao dia. Uma equipe de quatro pode resolver 48. Após sete dias, os cenários terminam com 26 e 0 pendências, respectivamente.

Altere os parâmetros, clique em **Simular** e abra **Ver valores por dia** para conferir o que o gráfico representa. **Exportar CSV** baixa os totais de cada dia dos dois cenários.

## Executar

Sirva a pasta por HTTP para carregar os módulos JavaScript.

```bash
python3 -m http.server 5174 --bind 127.0.0.1
```

Abra `http://127.0.0.1:5174`. Execute `npm test` com Node.js 22 para verificar o modelo.

## Modelo

A capacidade diária é o total de minutos disponíveis da equipe dividido pelo tempo por chamado, arredondado para baixo. Em cada dia, o simulador adiciona as novas entradas à fila, atende até o limite de capacidade e carrega as pendências para o dia seguinte. O cenário considera dias úteis consecutivos, entradas constantes e produtividade fixa. Os dados são fictícios.

## About this project

A browser-based support capacity planner. Compare two staffing scenarios, inspect daily queue projections, and export the results to CSV.
