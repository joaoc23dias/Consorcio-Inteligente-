# Arquitetura visual

## Problema encontrado no protótipo atual
O Raio-X, que é uma ferramenta de diagnóstico, vem depois do formulário de agendamento. E há seções soltas depois das cinco principais. A proposta abaixo agrupa tudo dentro das cinco.

## Início: ordem proposta
| Seção | Contém | Fundo |
|---|---|---|
| 01 Hero | Manchete, edifício, diagnóstico e simulação, entradas por objetivo | verde |
| 02 Método | Livro das quatro etapas, o que acontece todo mês | verde e marfim |
| 03 Inteligência e simulação | Painel do Plano, Régua dos Meses | verde |
| 04 Autoridade e confiança | Sala, Dossiê, quem monta o plano, relatos | marfim e mineral |
| 05 Diagnóstico patrimonial | Raio-X, depois agendamento | mineral e verde |
| Encerramento | Dúvidas, selos, rodapé | verde e marfim |

## Exemplos de aplicação (computador)
01 Hero, assimétrico 5 + 7
```
| Decisões patrimoniais   |                        |
| com inteligência,       |       EDIFÍCIO         |
| antes da parcela        |    (sangra à direita)  |
| [Começar] Simular       |                        |
| Imóvel · Veículo · Patrimônio · Empresa · Carta   |
```
02 Método, livro aberto 6 + 6
```
| Método Consórcio      || 1 Conversa    2 Diagnóstico |
| Inteligente           ||   leva: ...     leva: ...   |
| |||||||||||.......    || 3 Estratégia  4 Acompanha.  |
```
03 Inteligência, 4 + 8
```
| Objetivo           | Imóvel de R$ 300 mil          |
| [Imóvel][Veículo]  | R$ 922,50   R$ 2.696,54       |
| Valor da carta     | ||||||||||||||||||||||||||    |
| [100][200][300]    | mês 1        ^exemplo   200   |
```
04 Autoridade
```
| SALA DE REUNIÃO (faixa inteira)                    |
| Antes de decidir,   | Banco Central        Ver    |
| confira             | Reclame Aqui         Ver    |
| RETRATO + texto     | RELATO GRANDE + lista       |
```
05 Diagnóstico, 5 + 7
```
| Em 5 perguntas...   |   Ficha Raio-X (exemplo)     |
| Escolha o horário   |   Formulário curto           |
```
Os valores dos exemplos são os que o protótipo já mostra.

## Celular
| Seção | Comportamento |
|---|---|
| Hero | Texto, botão e depois a foto. Objetivos em grade de duas colunas |
| Método | Uma etapa abaixo da outra, com a régua marcando a posição |
| Simulação | Controles, resultado e gráfico, nessa ordem |
| Autoridade | Fontes em lista, relato principal no topo |
| Diagnóstico | Ficha, botão do Raio-X, formulário |
| Fixo | Barra de agendar e WhatsApp, sem cobrir campo de formulário |

## Ritmo
Uma ideia por tela, um elemento forte por seção. Faixas claras e escuras alternam para separar assuntos.
