# Joinville Vôlei — Site Oficial

Página web simples e responsiva dedicada ao **Joinville Vôlei**, com informações sobre a trajetória do clube, a prateleira de títulos e uma seção interativa para compra de ingressos.

## Funcionalidades

* **Cabeçalho e navegação:** apresentação da equipe catarinense e links para as seções da página.
* **História:** origem do projeto em Joinville (SC) e mando de jogos no Ginásio Centro de Eventos Cau Hansen, com o escudo do clube.
* **Prateleira de títulos:** conquistas e campanhas do time (Superliga C, Superliga B, Superliga A, Copa do Brasil, Campeonato Catarinense e Copa Joinville Vôlei).
* **Compra de ingressos:** formulário com escolha de setor (*Arquibancada*, *Cadeiras Beira da Quadra* e *Camarote / VIP*), quantidade (1 a 10) e cálculo do valor total em reais (`R$`).

## Tecnologias utilizadas

* **HTML5** para a estrutura das seções e do formulário.
* **CSS3** com paleta inspirada nas cores do Joinville Vôlei (azul, verde e branco) e layout responsivo.
* **JavaScript (Vanilla JS)** para validação dos dados e exibição do resumo da reserva.

## Estrutura de pastas


joinville-volei/
├── css/
│   └── style.css
├── img/
│   └── joinville volei.png
├── js/
│   └── script.js
├── index.html
└── README.md

## Registro de Testes do Formulário

| Caso de Teste | Dados Informados | Comportamento Esperado | Resultado Obtido |
| :--- | :--- | :--- | :--- |
| **CT01 — Nome vazio** | Nome: `""`, Setor: `"Arquibancada - R$ 40,00"`, Quantidade: `1` | Recusar envio e solicitar o nome do torcedor(a). | Exibida mensagem pedindo para informar o nome do torcedor(a) e foco no campo. |
| **CT02 — Quantidade zero** | Nome: `"Gabriel Silva"`, Setor: `"Arquibancada - R$ 40,00"`, Quantidade: `0` | Recusar envio por quantidade abaixo do mínimo. | Exibida mensagem orientando quantidade de ingressos entre 1 e 10. |
| **CT03 — Quantidade acima do limite** | Nome: `"Gabriel Silva"`, Setor: `"Camarote / VIP - R$ 100,00"`, Quantidade: `12` | Recusar envio por ultrapassar o máximo permitido. | Exibida mensagem orientando quantidade de ingressos entre 1 e 10. |
| **CT04 — Quantidade negativa** | Nome: `"Gabriel Silva"`, Setor: `"Cadeiras Beira da Quadra - R$ 60,00"`, Quantidade: `-2` | Recusar número negativo. | Exibida mensagem orientando quantidade de ingressos entre 1 e 10. |
| **CT05 — Dados válidos** | Nome: `"Gabriel Silva"`, Setor: `"Arquibancada - R$ 40,00"`, Quantidade: `2` | Calcular total de `R$ 80,00` e confirmar reserva. | Exibida mensagem de reserva confirmada com nome, setor, quantidade e total de `R$ 80,00`. |

## Créditos e Declaração Ética
- **Imagens:** Pegas todas do google
- **Informações históricas:** Dados da historia segundo o google
- **Uso de Inteligência Artificial:** Foi utilizada na verificação de erros e tambem para auxiliar o trabalho de css.