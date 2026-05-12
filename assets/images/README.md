# Imagens das perguntas

Esta pasta deve receber as imagens usadas nas 15 perguntas do quiz.

O jogo procura automaticamente as imagens pelos nomes abaixo. Use exatamente esses nomes:

Os arquivos `.png` criados inicialmente são placeholders vazios. Substitua cada um pela imagem real correspondente quando as imagens estiverem prontas.

- `pergunta-01.png`
- `pergunta-02.png`
- `pergunta-03.png`
- `pergunta-04.png`
- `pergunta-05.png`
- `pergunta-06.png`
- `pergunta-07.png`
- `pergunta-08.png`
- `pergunta-09.png`
- `pergunta-10.png`
- `pergunta-11.png`
- `pergunta-12.png`
- `pergunta-13.png`
- `pergunta-14.png`
- `pergunta-15.png`

## Relação das imagens com as perguntas

- `pergunta-01.png`: Qual é o nome da nossa cidade?
- `pergunta-02.png`: Muitas tradições de Brusque vieram de qual lugar?
- `pergunta-03.png`: Brusque fica em qual país?
- `pergunta-04.png`: Qual é o nome da principal festa de Brusque?
- `pergunta-05.png`: O nome "Fenarreco" lembra qual animal?
- `pergunta-06.png`: As músicas das festas em Brusque são:
- `pergunta-07.png`: Em Brusque, existem desfiles?
- `pergunta-08.png`: Qual o animal que mais tem na beira rio?
- `pergunta-09.png`: A cidade de Brusque tem um time de futebol?
- `pergunta-10.png`: Brusque tem um lugar que abriga diversos animais, qual o nome desse lugar?
- `pergunta-11.png`: Em Brusque tem um grande parque chamado:
- `pergunta-12.png`: Qual o nome desse lugar em Brusque?
- `pergunta-13.png`: Em Brusque tem muitos:
- `pergunta-14.png`: Em Brusque de vez em quando tem:
- `pergunta-15.png`: Conhecer a história da cidade é importante porque?

## Formato e tamanho recomendado

O formato esperado é PNG.

Tamanhos recomendados:

- 800x500 pixels
- 1000x600 pixels

Use imagens leves para o jogo carregar rápido, principalmente em computadores simples ou tablets.

## Usando JPG

Se quiser usar JPG em vez de PNG, será necessário alterar o caminho da imagem no arquivo `js/questions.js`.

Exemplo:

```javascript
imagem: "assets/images/pergunta-01.jpg"
```

Se uma imagem não existir, o jogo não quebra. Ele mostra uma área visual amigável com o texto "Imagem da pergunta".
