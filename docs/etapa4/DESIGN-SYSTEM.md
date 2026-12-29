# Mini design system (caminho A)
Direção aprovada em 29/12/2026 (A com o painel do B). Estende as variáveis de app/globals.css.

## Tokens
```css
:root{
  --pinho-escuro:#0F2C24; --pinho:#1E4A3D; --marfim:#F3EFE6; --bg-alt:#EAE4D7;
  --ink:#12231D; --ink-soft:#3F534B; --on-green:#F4EFE6; --on-green-soft:#C9D3CE;
  --ouro:#CDA662; --ouro-tx:#75561F; --rule:#DED7C8; --rule-strong:#CBC3B2;
  --serif:'Instrument Serif',Georgia,serif; --sans:'Montserrat Variable',Arial,sans-serif;
  --t-manchete:clamp(42px,5.4vw,68px); --t-titulo:clamp(30px,3.4vw,46px);
  --t-sub:22px; --t-texto:16px; --t-apoio:14px; --t-nota:13px;
  --e1:4px; --e2:8px; --e3:12px; --e4:16px; --e5:24px; --e6:32px; --e7:48px; --e8:64px; --e9:96px; --e10:128px;
  --raio-sm:12px; --raio:20px;
  --t-toque:160ms; --t-muda:250ms; --t-troca:300ms; --ease-out:cubic-bezier(.23,1,.32,1);
}
```

## Cor
Proporção: verde 60, marfim 30, ouro 10. Apoio: mineral e linhas. Vermelho só na logo Gaia.
| Par | Contraste | Regra |
|---|---|---|
| ink / marfim | 14,25 | livre |
| on-green / pinho-escuro | 13,04 | livre |
| ouro / pinho-escuro | 6,56 | livre |
| ouro-tx / bg-alt | 5,33 | texto dourado em fundo claro |
| ouro / marfim | 1,98 | proibido em texto |

## Hierarquia editorial
Uma manchete por página. Título de seção, subtítulo, texto e nota. Aviso legal nunca abaixo de 13 px. Linha de até 68 caracteres. Sem rótulo em caixa alta acima de título.

## Grid e espaço
12 / 6 / 4 colunas; largura máxima 1200 px; margem de 20 a 48 px; quebras em 760 e 980 px. Entre seções: 96 px no computador, 64 no celular. Dentro de grupo: 8 a 16 px.

## Bordas e divisores
Linha de 1 px (--rule ou branco a 14%). Cantos 12 px em controles e 20 px em painéis. Foto sangrada sem canto. Sombra só no que flutua.

## Botões
| Tipo | Uso | Visual |
|---|---|---|
| Primário | Uma ação por tela | Fundo ouro, texto ink, 48 px de altura |
| Secundário | Ação alternativa | Texto sublinhado |
| Seletor | Escolher objetivo ou valor | Borda 1 px; escolhido em fundo marfim ou pinho |
Estados: foco visível, pressionado (0,98), desativado, carregando e erro em texto.

## Ícones e ilustrações
Linha de 1,5 px em grade 24: casa, veículo, patrimônio, empresa, documento, seta, fechar, tocar. Sem ilustração decorativa. Desenho só para explicar (a casa na Régua).

## Fotografia e tratamento
Luz natural de fim de tarde, verde e madeira, contraste suave, sem filtro dourado aplicado. Sem tema de interior ou cidade. Sem pessoa gerada apresentada como equipe ou cliente. WebP, recorte definido por tela, texto alternativo.

## Elemento proprietário: Régua dos Meses
Traços verticais dos meses do plano; ouro até o mês de exemplo, verde acinzentado depois. Sempre com unidade, fonte (tabela HS) e o aviso de que não há data garantida. Não vira fundo decorativo.

## Animação e microinteração
| Ação | Resposta | Tempo |
|---|---|---|
| Tocar | escala 0,98 | 160 ms |
| Mudar carta | número e Régua atualizam | 250 ms |
| Trocar relato ou etapa | substituição suave | 300 ms |
Sem repetição e sem entrada animada em toda seção. Com movimento reduzido, troca imediata.

## Se escolher B ou C
Mudam os tokens de cor, fonte e composição. Grid, estados, acessibilidade e regras de compliance continuam.
