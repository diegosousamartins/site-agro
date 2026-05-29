// Função para simular cenários de mercado
function calcularTendencia(cenario) {
    const resultadoDiv = document.getElementById('resultado-simulacao');
    
    let mensagem = "";
    let corTexto = "#333";

    switch(cenario) {
        case 'alta':
            mensagem = "📈 **Tendência de Margem Alta:** Cenário excelente para exportadores. Oportunidade de travar preços na bolsa e garantir insumos para a próxima safra.";
            corTexto = "#2e7d32"; // Verde escuro
            break;
        case 'baixa':
            mensagem = "📉 **Alerta de Margem Estreita:** Custos de produção elevados e excesso de oferta. Foco total em gestão de processos, redução de desperdício e uso de travas de seguro.";
            corTexto = "#c62828"; // Vermelho
            break;
        case 'estavel':
            mensagem = "📊 **Mercado Estável:** Momento ideal para planejamento de longo prazo, investimentos em tecnologia de precisão e negociação de contratos futuros.";
            corTexto = "#ef6c00"; // Laranja/Amarelo escuro
            break;
        default:
            mensagem = "Selecione um cenário para análise.";
            corTexto = "#333";
    }

    // Atualiza o texto e a cor dinamicamente na tela
    resultadoDiv.innerHTML = mensagem;
    resultadoDiv.style.color = corTexto;
}

// Efeito simples de clique suave para os links do menu
document.querySelectorAll('header nav ul li a').forEach(link => {
    link.addEventListener('click', function(e) {
        // Apenas para links internos
        if(this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
