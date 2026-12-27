---
name: jp-marca
description: Identidade visual e voz da marca JP Abrahão — paleta verde-tinta com regras de contraste, hierarquia por elevação de superfície, as três tipografias e seus papéis, uso do logotipo e símbolo, e tom de voz com exemplos. Use sempre que escrever texto voltado ao público, escolher cor, tipografia ou espaçamento, criar componente de interface, ou produzir qualquer peça que leve a marca.
---

# Marca JP Abrahão

Consultoria individual de sistemas, automação e marketing com IA para empresas de
pequeno e médio porte. O posicionamento é: sua empresa não precisa de uma software
house, precisa de resultado.

## Paleta

```
#0C1009   fundo da página
#131A0F   seção alternada
#253619   card
#3A5228   borda de card
#2FA36B   verde primário
#7FD4A2   verde claro
#1A5C3C   verde escuro
#0D2318   verde quase preto
#E8EDE6   texto
#9DB096   texto de apoio
#D9A03C   âmbar
```

### Regras de uso que não são opcionais

**O verde primário `#2FA36B` não vai sobre card.** Contra `#253619` ele dá
2,76:1 e reprova em contraste. Sobre card, use `#7FD4A2`. Isso apareceu numa
auditoria WCAG e é fácil de esquecer, porque a combinação parece funcionar a olho.

**Sobre fundo claro, verde é `#1A5C3C`.** O verde primário perde contraste em
superfície off-white.

**`#9DB096` é legenda, não parágrafo.** Texto corrido de leitura usa `#E8EDE6`.
Usar o tom de apoio em parágrafo prejudica a legibilidade — foi apontado em
análise externa de UX.

**Âmbar é alerta, nunca decoração.** É a única cor fora da família verde e existe
para marcar o que precisa de atenção. Usado como enfeite, perde a função.

**Nunca preto puro nem branco puro.** O fundo é `#0C1009` e o texto é `#E8EDE6`.

## Hierarquia visual

Hierarquia se cria por **elevação de superfície**, não por cor. Card mais claro
que o fundo, com borda visível. Essa foi a correção que resolveu sete problemas
apontados numa análise de UX externa — a alternativa que o relatório propunha era
pintar os cards de verde, e isso gasta a cor de marca como papel de parede.

**Um destaque por seção, no máximo.** Preenchimento verde ou off-white fica
reservado ao elemento que deve dominar. Pintar todos os cards de um grupo anula o
destaque; alternar cores em sequência parece template.

**Destaque de card é estado de interação, não permanente.** Dentro de um mesmo
grupo os cards são pares, não hierarquia — destaque fixo sugere uma importância
que o conteúdo não tem. O preenchimento aparece no ponteiro em cima e no foco de
teclado, com transição de 150 a 200 ms em cor apenas.

Como celular não tem ponteiro, o estado base precisa se sustentar sozinho.

## Tipografia

Três famílias, cada uma com um trabalho. Nenhuma substitui a outra.

**Sora** — exclusiva da marca. Logotipo, rótulos curtos e números de destaque.
Nunca em texto corrido: foi desenhada para interface e cansa em bloco longo.

**Fraunces** — títulos e chamadas. Serifada com formas ligeiramente irregulares, e
é isso que faz a marca ler como pessoa escrevendo, não empresa comunicando.

**Inter** — texto corrido, formulários e tabelas. Neutra de propósito. Nunca
abaixo de 16 pixels no corpo.

Evite: acentuar uma palavra solta no título com cor ou itálico, rótulo em caixa
alta acima de cada seção, sublinhado em título (lê como link).

## Logotipo e símbolo

O nome é **JP Abrahão**, com acento. Nunca "JP Abrahao", "J.P." ou "Jp".

No logotipo, "JP" vai em Sora peso 700 no verde primário e "Abrahão" em peso 300
no tom de texto. O contraste de espessura é intencional: "JP" aproxima, "Abrahão"
dá peso.

O símbolo são três arcos concêntricos saindo de um ponto, em duas versões. A de
traço aberto é a principal, para fundo escuro. A de bloco sólido é a reduzida,
para favicon e avatar — os traços finos somem abaixo de 32 pixels, e é por isso
que a variante existe.

Seis coisas que quebram a marca: trocar a cor, distorcer em um eixo só,
rotacionar, adicionar sombra ou brilho, aplicar sobre foto cheia, e reescrever o
nome.

## Tom de voz

**Primeira pessoa do singular.** É uma pessoa só, e isso é vantagem.

> Evitar: nossa equipe desenvolve soluções sob medida para o seu negócio.
> Usar: eu construo o sistema junto com você, do diagnóstico à entrega.

**Número no lugar de adjetivo.**

> Evitar: ganhos expressivos de produtividade e eficiência operacional.
> Usar: de seis horas por dia para uma hora e meia.

**Sem superlativo.**

> Evitar: a melhor solução do mercado, com resultados garantidos.
> Usar: funciona bem para relatório recorrente. Para o que muda toda semana, não
> compensa.

**Explica sem infantilizar.**

> Evitar: vamos implementar um pipeline de ETL com orquestração via webhook.
> Usar: os dados das três planilhas passam a se juntar sozinhos, toda madrugada.

## Nunca prometer o que não se garante

Não vender sucesso antes de entender o problema. Dizer o que dá, o que não dá e o
que não vale a pena fazer.

Isso vale especialmente para número em peça de venda. Uma calculadora que mostra o
custo atual da equipe e chama aquilo de "economia" está prometendo que o cliente
demite todo mundo — e não é isso que o serviço entrega. Estimativa de economia
sempre aplica um percentual declarado sobre o custo, e diz na tela de onde ele vem.
