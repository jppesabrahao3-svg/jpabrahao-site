---
name: jp-ambiente
description: Regras do ambiente de desenvolvimento do João Pedro Abrahão — Windows com PowerShell, Next.js 16 com App Router, entrega de arquivos completos, armadilhas de codificação e acentuação, e quais comandos ele executa pessoalmente. Use sempre que for escrever, alterar ou entregar arquivo neste ambiente, sugerir comando de terminal, ou explicar um passo manual.
---

# Ambiente de trabalho — JP Abrahão

## Quem vai executar

João nunca programou antes destes projetos. Ele entende arquitetura e decide bem,
mas não lê código fluentemente e não identifica sozinho por que um comando falhou.

O que isso muda na prática:

- Toda instrução manual precisa dizer **qual arquivo abrir, o que clicar e qual
  resultado esperar**. "Ajuste a configuração" não é instrução; "abra
  `app/layout.tsx`, procure a linha que importa as fontes" é.
- Todo comando de terminal vem acompanhado do **resultado esperado**. Se o
  resultado real for diferente, ele precisa saber que algo deu errado sem
  precisar interpretar a mensagem.
- Um comando por vez quando o passo é arriscado. Vários comandos colados de uma
  vez escondem qual deles falhou.

## Entrega de arquivo — a regra que mais importa

**Sempre entregue o arquivo completo. Nunca "substitua a linha X por Y".**

Substituição parcial já quebrou o código dele várias vezes, e ele não consegue
diagnosticar o estrago depois. Mesmo que a mudança seja de uma linha, o arquivo
sai inteiro.

Depois de gravar qualquer arquivo, verifique:

```powershell
Get-Content "caminho\do\arquivo" | Measure-Object -Line
```

Se a contagem vier muito diferente do esperado, a gravação falhou.

## Armadilhas de PowerShell

Estas três causaram bugs reais e devem ser aplicadas por padrão, sem precisar
lembrar:

**Here-string sempre com aspas simples.** Use `@'...'@`, nunca `@"..."@`. Com
aspas duplas o PowerShell interpola, e `${...}` de template literal de JavaScript
é comido antes de chegar no arquivo.

**Gravação com WriteAllText, não Set-Content.** `Set-Content` grava em uma
codificação que quebra acento no build. Use:

```powershell
[System.IO.File]::WriteAllText(
  "caminho\do\arquivo",
  $conteudo,
  (New-Object System.Text.UTF8Encoding($false))
)
```

O `$false` remove o BOM. Com BOM, o Next reclama em arquivos de configuração.

**Apague o cache do Next quando a tela mostrar código velho.** Escrita externa no
projeto não invalida o cache. Depois que arquivos são gravados por fora do
editor, a tela pode exibir a versão anterior e parecer bug de cálculo:

```powershell
Remove-Item -Recurse -Force .next
npm run dev
```

## O que ele executa, não o assistente

**Comandos que mexem no `.git` são dele.** O assistente não roda `git` pela
ponte de arquivos — isso já travou o repositório uma vez com `index.lock`.
Entregue os comandos para ele colar; não execute.

**Credencial nunca aparece no chat.** Chave de API, senha e token vão direto no
`.env.local` pelo editor. Se um passo precisar de credencial, diga qual variável
criar e deixe o valor com ele.

## Stack e caminhos

Os dois projetos são Next.js 16 com App Router, TypeScript e Tailwind.

- Site e portfólio: `jpabrahao-site` — publicado em `jpabrahao.com.br`
- App financeiro: `gestor` — publicado em `gestor.jpabrahao.com.br`

Ele trabalha em duas máquinas e o caminho muda entre elas. Confirme antes de
assumir:

```
C:\Users\User\Documents\Projetos\<projeto>
C:\Users\jppes\Documents\Projetos\<projeto>
```

O deploy é automático na Vercel a cada push. Não existe passo manual de publicação.

## Validação antes de subir

Nesta ordem:

```powershell
npx tsc --noEmit
npm run build
```

O primeiro pega erro de tipo sem gerar build. O segundo confirma que compila de
verdade. Só depois disso o código sobe.

## Erro nunca fica escondido

Falha em log de terminal não serve, porque ele não acompanha o terminal enquanto
usa a tela. Toda falha de operação precisa aparecer na interface com a mensagem
completa — não um "algo deu errado" genérico.

Operação que fala com serviço externo grava progresso parcial, para que uma
interrupção no meio não perca o que já foi feito.
