// Comportamento simples e profissional para interação do usuário

document.getElementById('formAgro').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que a página recarregue ao enviar

    // Coleta dos dados do formulário
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;

    if(nome && email) {
        // Exibe uma mensagem amigável de sucesso para o visitante
        alert(`Olá ${nome}, obrigado pelo contato! Recebemos sua mensagem e responderemos em breve no e-mail: ${email}.`);
        
        // Limpa o formulário
        this.reset();
    }
});