const form = document.getElementById('bmiForm');
const result = document.getElementById('result');

function calcularIMC(peso, alturaCm) {
  const alturaM = alturaCm / 100;
  return peso / (alturaM * alturaM);
}

function classificarIMC(imc) {
  if (imc < 18.5) return { text: 'Abaixo do peso', color: '#60a5fa' };
  if (imc < 25) return { text: 'Peso normal', color: '#6ee7b7' };
  if (imc < 30) return { text: 'Sobrepeso', color: '#fbbf24' };
  return { text: 'Obesidade', color: '#fb7185' };
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const weight = parseFloat(document.getElementById('weight').value);
  const height = parseFloat(document.getElementById('height').value);

  if (!weight || !height || weight <= 0 || height <= 0) {
    result.innerHTML = '<p>Por favor, informe valores válidos para peso e altura.</p>';
    return;
  }

  const bmi = calcularIMC(weight, height);
  const category = classificarIMC(bmi);

  result.innerHTML = `
    <p>Seu IMC é <strong>${bmi.toFixed(1)}</strong>.</p>
    <span style="color: ${category.color};">${category.text}</span>
  `;
});
