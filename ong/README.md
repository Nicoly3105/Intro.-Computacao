ONG Sementes do Saber

Projeto desenvolvido para a disciplina de Introdução à Computação.

Sobre o projeto

A Sementes do Saber é uma ONG fictícia que tem como objetivo incentivar a educação, a criatividade e a leitura entre crianças e adolescentes.

Segunda versão — JavaScript e APIs

Nesta versão, foram adicionadas funcionalidades interativas ao site institucional.

Calculadora de impacto da doação

O usuário informa um valor em reais e o JavaScript calcula a quantidade aproximada de livros que poderiam ser adquiridos com a contribuição, considerando um valor estimado de R$ 25 por livro.

Formulário de voluntariado

O formulário possui validação de e-mail em tempo real e preenchimento automático do endereço através da API ViaCEP.

Ao informar o CEP, o sistema realiza uma requisição utilizando fetch e apresenta os dados retornados pela API nos campos de endereço, bairro, cidade e estado.

O formulário também apresenta mensagens de validação e confirmação. Por se tratar de um projeto acadêmico sem backend, os dados não são armazenados nem enviados.

Conceitos utilizados

- Manipulação do DOM.
- Alteração dinâmica de conteúdo HTML e estilos CSS.
- Eventos de clique, digitação e envio de formulário.
- Consumo de API externa com fetch.
- Tratamento de erros.
- Funções assíncronas.
- Validação de formulários.

Tecnologias

- HTML5
- CSS3
- JavaScript
- API ViaCEP

Como executar

Abra o arquivo index.html no navegador ou utilize a extensão Live Server no Visual Studio Code.

É necessário possuir conexão com a internet para realizar a consulta de CEP.