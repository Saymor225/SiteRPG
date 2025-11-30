
document.addEventListener('DOMContentLoaded', function() {
    // 1. Seleciona os elementos usando seus IDs
    const mobileBtn = document.getElementById('mobile_btn');
    const mobileMenu = document.getElementById('mobile_menu');

    // 2. Anexa o event listener de clique ao botão
    if (mobileBtn) {
        mobileBtn.addEventListener('click', function() {
            // Alterna a classe 'active' no menu
            if (mobileMenu) {
                mobileMenu.classList.toggle('active');
            }
            
            // Encontra o ícone dentro do botão
            const icon = this.querySelector('i');
            
            // Alterna as classes 'fa-bars' e 'fa-xmark' no ícone
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-xmark');
            }
        });
    }
});
