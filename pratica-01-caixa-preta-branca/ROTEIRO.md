# Prática 01: caixa-preta x caixa-branca com IA

**Disciplina:** Teste e Qualidade de Software, ADS, IFCE Campus Boa Viagem
**Nome:** [seu nome]

## O que você vai fazer

Um colega escreveu a função que calcula o preço do ingresso do **Cine Sertão**, e ela precisa ser testada antes de ir para produção. Você vai pedir testes a uma IA de três formas e depois medir o que cada uma alcançou:

- **Caixa-preta:** a IA conhece só a **especificação**, o que a função *deveria* fazer.
- **Caixa-branca:** a IA conhece só o **código**, como a função *foi feita*.
- **Caixa-cinza:** a IA conhece **as duas coisas**, e a especificação é a referência.

## O que tem nesta pasta

| Arquivo | Conteúdo |
|---|---|
| `especificacao.md` | As regras do preço do ingresso |
| `src/ingresso.js` | O código do colega, que você vai testar |
| `test/` | Onde você vai salvar os testes gerados pela IA |
| `ROTEIRO.md` | Este roteiro, com a ficha de registro no final |

---

## Passo 0: o seu repositório da disciplina (10 min, só na primeira prática)

Todas as práticas da disciplina ficam num **único repositório seu**, uma pasta por prática. No fim do semestre, ele vira o seu portfólio de testes.

1. No GitHub, crie um repositório **público** chamado **`tqs-seunome`** (exemplo: `tqs-maria-silva`), marcando a opção **Add a README file**.
2. Descompacte o `pratica-estudante.zip`. A pasta descompactada se chama **`pratica-01-caixa-preta-branca`**.
3. Você vai enviar essa pasta para o repositório no **Passo 7**, no fim da aula. Por enquanto, trabalhe nela no computador.

> Nas próximas práticas, o repositório já existe: você só acrescenta a pasta nova.

---

## Passo 1: abrir a pasta e conferir o Node (5 min)

1. Abra a pasta `pratica-01-caixa-preta-branca` no editor (VS Code ou outro).
2. Abra um terminal **dentro da pasta** (no VS Code: menu *Terminal* > *New Terminal*).
3. Digite:

```
node -v
```

Deve aparecer `v20` ou um número maior. Se aparecer `v18` ou um erro, chame o professor.

> **Atenção:** neste momento, abra **só** o arquivo `especificacao.md`. Não abra o `src/ingresso.js` ainda.

---

## Passo 2: rodada da caixa-preta (20 min)

1. Leia a especificação com calma.
2. Abra uma **conversa nova** numa IA (ChatGPT, Gemini, Claude, Copilot ou outra).
3. Copie o texto abaixo, cole na IA e, no lugar indicado, cole **todo** o conteúdo do `especificacao.md`:

```
Escreva testes automatizados em JavaScript, usando node:test e node:assert/strict,
para a função descrita na especificação abaixo. Importe a função assim:
const { precoIngresso } = require("../src/ingresso.js");
Cubra todas as regras, os valores de fronteira e os casos de erro.
Responda só com o código, num único arquivo.

[COLE AQUI O CONTEÚDO DE especificacao.md]
```

4. Na pasta `test`, crie o arquivo **`caixa-preta.test.js`** e cole nele o código que a IA gerou.
5. No terminal, rode:

```
node --test test/caixa-preta.test.js
```

6. No fim da saída aparecem as linhas `pass` (testes que passaram) e `fail` (testes que falharam). Anote os números na ficha.

✖ test\caixa-preta.test.js (41.1995ms)
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 47.2376

✖ failing tests:

test at test\caixa-preta.test.js:1:1
✖ test\caixa-preta.test.js (41.1995ms)
  'test failed'

## Passo 3: rodada da caixa-branca (15 min)

1. Agora sim, abra o arquivo `src/ingresso.js`.
2. Abra **outra conversa nova** na IA. Não use a mesma conversa: a IA desta rodada não pode ter visto a especificação.
3. Copie o texto abaixo, cole na IA e, no lugar indicado, cole **todo** o conteúdo do `src/ingresso.js`:

```
Escreva testes automatizados em JavaScript, usando node:test e node:assert/strict,
para o código abaixo. Importe a função assim:
const { precoIngresso } = require("../src/ingresso.js");
Cubra todos os caminhos do código: cada if e cada condição.
Responda só com o código, num único arquivo.

[COLE AQUI O CONTEÚDO DE src/ingresso.js]
```

4. Na pasta `test`, crie o arquivo **`caixa-branca.test.js`** e cole nele o código gerado.
5. No terminal, rode:

```
node --test test/caixa-branca.test.js
```

6. Anote os números na ficha.

✔ lança erro para dia da semana inválido (0.9114ms)
✔ lança erro para dia vazio (0.0995ms)
✔ aceita todos os dias válidos sem lançar erro (0.1542ms)
✔ bebê com menos de 2 anos é grátis (0.6299ms)
✔ bebê com menos de 2 anos é grátis mesmo em dia de promoção (0.1009ms)
✔ adolescente de 13 a 17 anos na quarta-feira paga 10 (0.0704ms)
✔ adolescente de 12 anos na quarta-feira não recebe promoção (0.1253ms)
✔ adolescente de 18 anos na quarta-feira não recebe promoção (0.0647ms)
✔ adulto sem benefícios paga inteira em dia comum (0.1913ms)
✔ estudante paga meia (0.2403ms)
✔ idoso acima de 60 paga meia (0.1008ms)
✔ idoso com exatamente 60 anos paga inteira (0.0461ms)
✔ estudante idoso acumula descontos pagando um quarto (0.0364ms)
✔ terça-feira aplica 20% de desconto sobre a inteira (0.044ms)
✔ terça-feira aplica desconto sobre a meia de estudante (0.0329ms)
✔ terça-feira aplica desconto sobre meia de idoso (0.0291ms)
✔ terça-feira com estudante idoso aplica todos os descontos (0.0314ms)
✔ terça-feira com bebê continua grátis (0.0328ms)
✔ promoção adolescente de quarta não sofre desconto de terça (0.0324ms)
ℹ tests 19
ℹ suites 0
ℹ pass 19
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 58.6227

## Passo 4: rodada da caixa-cinza (15 min)

1. Abra **mais uma conversa nova** na IA.
2. Copie o texto abaixo e cole, nos lugares indicados, a especificação e o código:

```
Escreva testes automatizados em JavaScript, usando node:test e node:assert/strict,
para a função abaixo. Importe a função assim:
const { precoIngresso } = require("../src/ingresso.js");
Use o código para encontrar todos os caminhos que precisam ser testados,
mas tire os resultados esperados SOMENTE da especificação.
Se o código fizer algo que a especificação não prevê, escreva um teste que
espere o comportamento da especificação.
Responda só com o código, num único arquivo.

ESPECIFICAÇÃO:
[COLE AQUI O CONTEÚDO DE especificacao.md]

CÓDIGO:
[COLE AQUI O CONTEÚDO DE src/ingresso.js]
```

3. Na pasta `test`, crie o arquivo **`caixa-cinza.test.js`** e cole nele o código gerado.
4. No terminal, rode:

```
node --test test/caixa-cinza.test.js
```

5. Anote os números na ficha.

✔ adulto, sábado: preço integral (0.9298ms)
✔ adulto, domingo: preço integral (0.6087ms)
✔ criança com até 2 anos não paga (idade 0) (0.0707ms)
✖ criança com até 2 anos não paga (idade 2) (0.6741ms)
✔ criança de 3 anos paga inteira (0.1438ms)
✔ estudante, sábado: meia-entrada (0.0675ms)
✖ idoso (60 anos), sábado: meia-entrada (0.1905ms)
✔ idoso (65 anos), sábado: meia-entrada (0.0641ms)
✔ estudante com 60 anos ou mais paga uma única meia-entrada (0.2224ms)
✖ estudante com 65 anos paga uma única meia-entrada (0.3071ms)
✖ adulto, terça-feira: 20% de desconto sobre a inteira (0.1642ms)
✖ estudante, terça-feira: 20% de desconto sobre a meia-entrada (0.1002ms)
✖ idoso, terça-feira: 20% de desconto sobre a meia-entrada (0.1401ms)
✖ estudante com 65 anos, terça-feira: desconto sobre uma única meia-entrada (0.0916ms)
✖ criança com até 2 anos não paga mesmo na terça-feira (0.0761ms)
✖ dia 'terca' (sem acento) é inválido conforme a especificação (0.2605ms)
✖ dia 'ter' é válido conforme a especificação (0.1635ms)
✔ dia 'seg' é válido (0.0596ms)
✖ dia 'qua' não aplica promoção adolescente da especificação (0.0931ms)
✔ dia 'qui' é válido (0.043ms)
✔ dia 'sex' é válido (0.0351ms)
✔ erro para dia da semana inválido (0.1834ms)
✖ erro para idade não inteira (0.0895ms)
✖ erro para idade negativa (0.0698ms)
✖ erro para idade maior que 120 (0.4784ms)
✔ idade 120 é válida (0.0632ms)
ℹ tests 26
ℹ suites 0
ℹ pass 12
ℹ fail 14
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 69.4201

## Passo 5: o que a caixa-preta deixou de ver? (10 min)

A **cobertura de código** mede quais linhas do código foram percorridas pelos testes. Rode os testes de **caixa-preta** de novo, agora medindo a cobertura:

```
node --test --experimental-test-coverage test/caixa-preta.test.js
```

Role até o **fim** da saída, até o trecho `start of coverage report`. Procure a linha do `ingresso.js`:

```
# file          | line % | branch % | funcs % | uncovered lines
#  ingresso.js  |  ...   |   ...    |   ...   | ...
```

A coluna **`uncovered lines`** mostra as linhas que **nenhum** teste de caixa-preta percorreu. Abra o `src/ingresso.js` e veja o que está nessas linhas. Anote na ficha.

O teste de ciaxa preta ignorou completamente descontos dados em dias específicos da semana.

## Passo 6: análise (15 min)

Abra lado a lado a especificação e os três arquivos de teste.

**Nos testes que FALHARAM:** quem está errado, o código ou o teste? Quem decide é a especificação.


**Nos testes que PASSARAM:** o valor esperado em cada teste está de acordo com a especificação? Procure testes que passaram, mas esperam um resultado que contraria alguma regra.

**Na cobertura:** as linhas não percorridas pela caixa-preta escondiam algum problema?


Preencha a ficha abaixo.

---

## Ficha de registro

|                            | Caixa-preta  | Caixa-branca | Caixa-cinza |
|---                         |---           |---|---|
| Quantos testes a IA gerou  |      1        | 19| 26|
| Quantos passaram no código |       0       | 19| 12|
| Quantos falharam no código |           1   |0 | 14|
| Problemas do código encontrados (descreva) | | | |
| Testes que passaram, mas esperam algo contrário à especificação (quais) | | | |

**IA usada:** [ex.: ChatGPT, Gemini, Claude, Copilot]

**Cobertura da caixa-preta (Passo 5):** linhas não percorridas: [ ]. O que há nessas linhas: [ ]

**Pergunta 1:** qual das três rodadas encontrou mais problemas? Por que você acha que isso aconteceu?
O teste de caixa preta, pois acabou não "cobrindo" todo o código, como por exemplo, os descontos em dias da semana específicos.

**Pergunta 2:** se você só pudesse usar uma das abordagens para testar um sistema real, qual escolheria, e o que perderia?

Escolheria o teste de caixa cinza por equilibrar eficiência e profundidade, unindo a visão do usuário ao conhecimento parcial da estrutura interna. Perderia a perspectiva cega e independente da caixa preta, que simula o usuário leigo sem viés técnico. Perderia também a garantia estrutural total da caixa branca, como cobertura completa de código e detecção de caminhos lógicos obscuros. Assim, ganharia pragmatismo, mas abriria mão da pureza externa e da certeza matemática da cobertura interna.
---

## Passo 7: entrega no GitHub (5 min)

1. Abra o seu repositório `tqs-seunome` no GitHub.
2. Clique em **Add file** > **Upload files** e arraste a pasta **`pratica-01-caixa-preta-branca`** inteira (com a ficha preenchida e os três arquivos de teste).
3. Mensagem do commit: `Prática 01: caixa-preta x caixa-branca`. Clique em **Commit changes**.
4. **Confira** se a pasta apareceu no repositório com as subpastas `src` e `test`. Se não aparecerem, envie de novo.
5. Envie no Classroom o link do seu repositório.

> Quem preferir pode usar o terminal (`git add`, `git commit` e `git push`).
