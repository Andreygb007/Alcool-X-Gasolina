// Pega elementos do DOM
const form = document.getElementById('formCalc');
const inputAlcool = document.getElementById('inputAlcool');
const inputGas = document.getElementById('inputGas');
const msgArea = document.getElementById('msgArea');
const resultCard = document.getElementById('resultCard');
const showAlcool = document.getElementById('showAlcool');
const showGas = document.getElementById('showGas');
const showRatio = document.getElementById('showRatio');
const bestChoice = document.getElementById('bestChoice');
const explanation = document.getElementById('explanation');
const badgeChoice = document.getElementById('badgeChoice');
const btnReset = document.getElementById('btnReset');
const btnExample = document.getElementById('btnExample');
// Função utilitária: converte o valor do input para número float,
// aceita vírgula ou ponto. Retorna NaN se inválido.
function parsePrice(str) {
    if (typeof str !== 'string') return NaN;
    // remove espaços
    let s = str.trim();
    // troca vírgula por ponto (usuário BR pode usar vírgula)
    s = s.replace(',', '.');
    // remove símbolo de R$ se houver
    s = s.replace(/[^0-9.]/g, '');
    if (s === '') return NaN;
    const n = Number(s);
    return Number.isFinite(n) ? n : NaN;
}
// Form submit -> calcular
form.addEventListener('submit', (ev) => {
    ev.preventDefault(); // impede envio padrão
    clearMsg();
    resultCard.classList.add('d-none');
    const a = parsePrice(inputAlcool.value);
    const g = parsePrice(inputGas.value);
    // Validação simples
    if (!isFinite(a) || !isFinite(g) || a <= 0 || g <= 0) {
        showAlert('Por favor insira preços válidos maiores que zero (ex.: 4,59).', 'danger');
        return;
    }
    // Cálculo da relação e decisão
    const ratio = a / g; // ex: 4.2 / 6.0 = 0.7
    const ratioPercent = ratio * 100;
    // Atualiza a exibição detalhada
    showAlcool.textContent = formatBRL(a);
    showGas.textContent = formatBRL(g);
    showRatio.textContent = ratioPercent.toFixed(2) + ' %';
    // Decisão segundo a regra dos 70%
    if (ratio <= 0.7) {
        // Álcool compensa
        bestChoice.textContent = 'Álcool é a melhor escolha';
        explanation.textContent = `Porque R$ Álcool é até 70% do preço da gasolina (relação: ${ratio.toFixed(3)}).`;
        badgeChoice.className = 'badge bg-success result-badge';
        badgeChoice.textContent = 'Álcool';
        showAlert('Segundo a regra, abastecer com Álcool compensa.', 'success');
    } else {
        // Gasolina compensa
        bestChoice.textContent = 'Gasolina é a melhor escolha';
        explanation.textContent = `Porque R$ Álcool está acima de 70% do preço da gasolina (relação: ${ratio.toFixed(3)}).`;
        badgeChoice.className = 'badge bg-primary result-badge';
        badgeChoice.textContent = 'Gasolina';
        showAlert('Segundo a regra, abastecer com Gasolina compensa.', 'info');
    }
    resultCard.classList.remove('d-none');
});
// Botão limpar
btnReset.addEventListener('click', () => {
    form.reset();
    clearMsg();
    resultCard.classList.add('d-none');
});
// Exemplo prático rápido (preenche campos)
btnExample.addEventListener('click', () => {
    inputAlcool.value = '4,20';
    inputGas.value = '6,00';
});
// Mostra alert (Bootstrap)
function showAlert(message, type = 'info') {
    msgArea.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Fechar"></button>
    </div>
  `;
}
function clearMsg() {
    msgArea.innerHTML = '';
}
// Formatação BRL simples (R$ 0,00)
function formatBRL(n) {
    try {
        return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    } catch (e) {
        return 'R$ ' + n.toFixed(2);
    }
}