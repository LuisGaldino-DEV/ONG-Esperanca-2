// Aguarda o documento HTML ser completamente carregado
document.addEventListener('DOMContentLoaded', function() {

    // Seleciona os elementos do DOM
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.main-nav'); // Seleciona a tag <nav>

    // Verifica se os elementos existem antes de adicionar o evento
    if (hamburger && navMenu) {
        // Adiciona um evento de clique ao botão hambúrguer
        hamburger.addEventListener('click', function() {
            // Adiciona/remove a classe 'is-active' no hambúrguer
            hamburger.classList.toggle('is-active');
            // Adiciona/remove a classe 'is-active' no menu de navegação
            navMenu.classList.toggle('is-active');
        });
    }

});
