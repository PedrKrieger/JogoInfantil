Feito por:  Pedro Henrique Krieger
            Artur Peixe Lang
            Lucas Kuhn Orthmann
            Lucas Gianezini
            Matheus Guilherme Beletti Pereira

# Quiz de Brusque

Jogo web educativo feito em HTML, CSS e JavaScript puro para crianças de 4 a 5 anos. O projeto apresenta um quiz lúdico sobre a cidade de Brusque, com customização de personagem, três níveis de dificuldade, pontuação e feedback final.

## Objetivo

O objetivo do jogo é aproximar as crianças de temas simples sobre Brusque, como cidade, cultura, natureza, festas, lugares conhecidos e história local, usando perguntas curtas, botões grandes e respostas fáceis de entender.

## Público-alvo

Crianças de 4 a 5 anos, com apoio de professores, familiares ou responsáveis durante a brincadeira.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript puro

## Como executar

1. Abra a pasta do projeto.
2. Clique duas vezes no arquivo `index.html`.
3. O jogo abrirá direto no navegador.

## Como editar perguntas

As perguntas ficam no arquivo `js/questions.js`, dentro da lista `QUESTIONS`.

Cada pergunta possui:

- `id`
- `texto`
- `imagem`
- `correta`
- `alternativas`

Exemplo:

```javascript
{
  id: 1,
  texto: "Qual é o nome da nossa cidade?",
  imagem: "assets/images/pergunta-01.png",
  correta: "Brusque",
  alternativas: {
    facil: ["Brusque", "Cidade do Sorvete", "Planeta Azul"],
    medio: ["Brusque", "Blumenau", "Itajaí"],
    dificil: ["Brusque", "Guabiruba", "Botuverá"]
  }
}
```

## Como editar alternativas

No arquivo `js/questions.js`, edite as listas `facil`, `medio` e `dificil`. A resposta correta deve estar presente em todas as dificuldades.

Recomendações:

- Fácil: alternativas bem óbvias e engraçadas, mas adequadas para crianças.
- Médio: alternativas relacionadas, mas ainda simples.
- Difícil: alternativas mais próximas, sem deixar injusto.

## Como funciona a dificuldade

Na tela inicial, a criança escolhe entre Fácil, Médio e Difícil. Ao clicar em uma dificuldade, o jogo começa imediatamente com o personagem mostrado na prévia.

As 15 perguntas são sempre as mesmas nos três modos.

O que muda:

- A ordem das perguntas é embaralhada em toda partida.
- A ordem das alternativas também é embaralhada.
- As alternativas erradas mudam conforme a dificuldade.
- A resposta correta continua sendo identificada mesmo depois do embaralhamento.

## Como funciona a customização do personagem

Na tela inicial, a criança vê a prévia do personagem e usa o botão `Personalizar` para abrir um modal de customização. Nesse modal, ela escolhe:

- Nome do personagem
- Cor da pele
- Cor dos olhos
- Modelo de cabelo
- Cor do cabelo
- Roupa completa

O personagem é desenhado com HTML e CSS, sem depender de imagens externas. A prévia muda em tempo real quando as opções são alteradas, e a tela inicial continua mostrando o personagem atualizado ao fechar o modal.

O jogo não usa `localStorage`, `sessionStorage` nem cookies. O nome, o personagem e o progresso ficam apenas em variáveis JavaScript enquanto a página está aberta.

## Créditos acadêmicos

Projeto desenvolvido como trabalho acadêmico para a Fundação Educacional de Brusque.

Este projeto foi feito para a disciplina/projeto de **Curricularização da Extensão 2026.1 - SI - Projeto Secretaria de Educação**.
