document.getElementById("gerar").addEventListener("click", async () => {
  const tipo = document.getElementById("tipo").value;
  const empresa = document.getElementById("empresa").value;
  const valor = parseFloat(document.getElementById("valor").value || 0).toFixed(2);
  const email = document.getElementById("email").value;

  const resposta = await fetch(`/templates/${tipo}.html`);
  let html = await resposta.text();

  html = html
    .replace(/{{ \$json\.clientName }}/g, empresa)
    .replace(/{{ \$json\.reportData\.totalValue\.toFixed\(2\)\.replace\('\.', ','\) }}/g, valor.replace('.', ','))
    .replace(/gerencia@emcare\.com\.br/g, email);

  const preview = document.getElementById("preview");
  preview.srcdoc = html;

  window.generatedHTML = html;
});

document.getElementById("copiar").addEventListener("click", () => {
  if (window.generatedHTML) {
    navigator.clipboard.writeText(window.generatedHTML);
    alert("HTML copiado para a área de transferência!");
  } else {
    alert("Gere o e-mail antes de copiar.");
  }
});
