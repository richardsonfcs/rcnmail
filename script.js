document.getElementById("gerar").addEventListener("click", async () => {
const tipo = document.getElementById("template").value;
const empresa = document.getElementById("empresa").value || "";
const cnpj = document.getElementById("cnpj").value || "";
const valor = parseFloat(document.getElementById("valor").value || 0).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});
const periodo = document.getElementById("periodo").value ? new Date(document.getElementById("periodo").value + "-01").toLocaleDateString("pt-BR",{month:"long",year:"numeric"}) : "";
const contato = document.getElementById("contato").value || "";
const resposta = await fetch(`templates/${tipo}.html`);
let html = await resposta.text();
html = html.replace(/{{empresa}}/g, empresa).replace(/{{cnpj}}/g, cnpj).replace(/{{valor}}/g, valor).replace(/{{periodo}}/g, periodo).replace(/{{contato}}/g, contato);
document.getElementById("resultado").value = html;
});
