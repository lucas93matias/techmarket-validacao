// Espera o HTML carregar completamente
document.addEventListener('DOMContentLoaded', function() {

    // 1. Pega os elementos do HTML
    const form = document.getElementById('cadastro-form');
    const cpfInput = document.getElementById('cpf');
    const dataInput = document.getElementById('dataNasc');
    const telInput = document.getElementById('telefone');

    // 2. Pega os elementos de mensagem de erro
    const cpfError = document.getElementById('cpf-error');
    const dataError = document.getElementById('data-error');
    const telError = document.getElementById('tel-error');

    // 3. Adiciona um "ouvinte" ao formulário para o evento 'submit'
    form.addEventListener('submit', function(event) {
        
        // 4. IMPEDE o formulário de recarregar a página
        event.preventDefault(); 
        
        let isCpfValido = validarCPF();
        let isDataValida = validarData();
        let isTelValido = validarTelefone();
        
        // 5. Verifica se TODOS os campos são válidos
        if (isCpfValido && isDataValida && isTelValido) {
            alert('Formulário válido! Dados prontos para enviar.');
        } else {
            alert('Formulário inválido. Corrija os campos em vermelho.');
        }
    });

    // --- FUNÇÕES DE VALIDAÇÃO (OS REQUISITOS DO PDF) ---

    // REQUISITO 1: Validar CPF (11 dígitos)
    function validarCPF() {
        // Remove tudo que não for número (pontos, traços, etc.)
        const cpf = cpfInput.value.replace(/\D/g, ''); 
        
        if (cpf.length !== 11) {
            cpfError.textContent = "O CPF deve conter exatamente 11 dígitos.";
            cpfInput.classList.add('input-error');
            cpfInput.classList.remove('input-success');
            return false;
        } else {
            cpfError.textContent = ""; // Limpa a mensagem de erro
            cpfInput.classList.remove('input-error');
            cpfInput.classList.add('input-success');
            return true;
        }
    }

    // REQUISITO 2: Validar Data de Nascimento
    function validarData() {
        const data = dataInput.value;
        // Expressão Regular (Regex) simples para DD/MM/AAAA
        const regex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

        if (!regex.test(data)) {
            dataError.textContent = "Formato inválido. Use DD/MM/AAAA.";
            dataInput.classList.add('input-error');
            dataInput.classList.remove('input-success');
            return false;
        } else {
            dataError.textContent = "";
            dataInput.classList.remove('input-error');
            dataInput.classList.add('input-success');
            return true;
        }
    }

    // REQUISITO 3: Validar Telefone (vamos checar 10 ou 11 dígitos)
    function validarTelefone() {
        // Remove tudo que não for número
        const tel = telInput.value.replace(/\D/g, ''); 
        
        if (tel.length < 10 || tel.length > 11) {
            telError.textContent = "O telefone deve ter 10 ou 11 dígitos (com DDD).";
            telInput.classList.add('input-error');
            telInput.classList.remove('input-success');
            return false;
        } else {
            telError.textContent = "";
            telInput.classList.remove('input-error');
            telInput.classList.add('input-success');
            return true;
        }
    }
});