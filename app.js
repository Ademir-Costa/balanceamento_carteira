const BRL = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const PCT = new Intl.NumberFormat("pt-BR", { style: "percent", minimumFractionDigits: 2, maximumFractionDigits: 2 });

const riskRank = { Alto: 3, Medio: 2, Médio: 2, Baixo: 1 };
const monthLabels = ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"];

const investments = [
  {
    id: "poupanca",
    name: "Poupança Sicredi",
    category: "Poupança",
    risk: "Baixo",
    annualReturn: 0.068,
    liquidity: "Diária",
    monthly: [0.52, 0.50, 0.54, 0.51, 0.56, 0.53, 0.55, 0.52, 0.57, 0.54, 0.55, 0.56],
    comment: "Baixa volatilidade e liquidez diária, útil para reserva de emergência. O custo é menor prêmio esperado frente à renda fixa pós-fixada."
  },
  {
    id: "rdc_pos",
    name: "Sicredinvest RDC Pós-fixado",
    category: "Renda Fixa",
    risk: "Baixo",
    annualReturn: 0.108,
    liquidity: "Conforme carência",
    monthly: [0.82, 0.84, 0.86, 0.83, 0.85, 0.87, 0.86, 0.84, 0.85, 0.86, 0.87, 0.88],
    comment: "Produto com risco de crédito mitigado pelo FGCoop até o limite aplicável. Favorece cenários de juros altos ou cortes graduais."
  },
  {
    id: "lci",
    name: "LCI",
    category: "Renda Fixa",
    risk: "Baixo",
    annualReturn: 0.102,
    liquidity: "Após carência",
    monthly: [0.78, 0.79, 0.80, 0.81, 0.80, 0.82, 0.81, 0.80, 0.82, 0.83, 0.82, 0.84],
    comment: "Isenção de IR para pessoa física melhora o retorno líquido. Exige atenção à carência e concentração por emissor."
  },
  {
    id: "lca",
    name: "LCA",
    category: "Renda Fixa",
    risk: "Baixo",
    annualReturn: 0.104,
    liquidity: "Após carência",
    monthly: [0.80, 0.80, 0.82, 0.81, 0.83, 0.82, 0.84, 0.83, 0.84, 0.85, 0.84, 0.85],
    comment: "Retorno líquido competitivo pela isenção de IR. Boa peça defensiva, mas deve respeitar prazo mínimo e liquidez."
  },
  {
    id: "fund_rf",
    name: "Fundo Renda Fixa",
    category: "Fundos de Investimentos",
    risk: "Médio",
    annualReturn: 0.112,
    liquidity: "D+0 a D+5",
    monthly: [0.75, 0.88, 0.70, 0.96, 0.82, 0.90, 0.86, 0.76, 0.92, 0.89, 0.83, 0.91],
    comment: "Traz gestão profissional e diversificação, com marcação a mercado. Pode oscilar mais que títulos mantidos até o vencimento."
  },
  {
    id: "fund_multi",
    name: "Fundo Multimercado",
    category: "Fundos de Investimentos",
    risk: "Médio",
    annualReturn: 0.128,
    liquidity: "D+5 a D+30",
    monthly: [0.40, 1.25, -0.15, 1.38, 0.72, 1.10, 0.54, -0.28, 1.42, 0.92, 0.35, 1.18],
    comment: "Busca prêmio acima do CDI com diversas classes de ativos. Exige horizonte maior e tolerância a meses negativos."
  },
  {
    id: "prev",
    name: "Previdência Privada",
    category: "Previdência",
    risk: "Médio",
    annualReturn: 0.115,
    liquidity: "Longo prazo",
    monthly: [0.62, 0.92, 0.58, 1.05, 0.80, 0.95, 0.88, 0.66, 1.02, 0.91, 0.76, 0.96],
    comment: "Adequada para objetivos longos e planejamento tributário. O benefício depende de prazo, regime tributário e disciplina de aportes."
  },
  {
    id: "acoes",
    name: "Renda Variável / Ações",
    category: "Renda Variável",
    risk: "Alto",
    annualReturn: 0.165,
    liquidity: "Bolsa",
    monthly: [-1.20, 2.70, -0.85, 3.10, 1.40, -1.75, 2.20, 0.65, -2.10, 3.35, 1.25, 2.00],
    comment: "Maior potencial de retorno com maior volatilidade e risco de perda. Deve ser limitado pelo perfil e pelo horizonte do associado."
  }
];

const profiles = {
  conservador: {
    title: "Carteira Conservadora",
    targetRisk: "Baixo",
    weights: { poupanca: 0.12, rdc_pos: 0.34, lci: 0.20, lca: 0.18, fund_rf: 0.10, fund_multi: 0.04, prev: 0.02, acoes: 0 },
    thesis: "Priorização de liquidez, preservação de capital e renda fixa. O retorno esperado acompanha a taxa básica de juros, com menor exposição a ativos de oscilação diária."
  },
  moderado: {
    title: "Carteira Moderada",
    targetRisk: "Médio",
    weights: { poupanca: 0.06, rdc_pos: 0.24, lci: 0.16, lca: 0.14, fund_rf: 0.16, fund_multi: 0.12, prev: 0.07, acoes: 0.05 },
    thesis: "Combina núcleo defensivo em renda fixa com fundos e pequena parcela em renda variável para buscar ganho real sem perder controle de volatilidade."
  },
  arrojado: {
    title: "Carteira Arrojada",
    targetRisk: "Alto",
    weights: { poupanca: 0.03, rdc_pos: 0.14, lci: 0.10, lca: 0.10, fund_rf: 0.13, fund_multi: 0.22, prev: 0.08, acoes: 0.20 },
    thesis: "Aceita maior oscilação em busca de retorno superior no ciclo. Mantém renda fixa como amortecedor, mas amplia multimercado e renda variável."
  }
};

const personTypes = {
  pf: {
    label: "Pessoa Física",
    badge: "PF",
    suitability:
      "Para PF, a proposta prioriza reserva de emergencia, produtos isentos quando fizerem sentido, previdencia para planejamento de longo prazo e renda variavel dentro do perfil.",
    adjustments: {}
  },
  pj: {
    label: "Pessoa Jurídica",
    badge: "PJ",
    suitability:
      "Para PJ, a proposta privilegia caixa, previsibilidade, liquidez operacional e diversificacao. Previdencia individual e beneficios fiscais de PF recebem peso menor ou sao realocados.",
    adjustments: {
      poupanca: 0.5,
      rdc_pos: 1.25,
      lci: 0,
      lca: 0,
      fund_rf: 1.25,
      fund_multi: 1.05,
      prev: 0,
      acoes: 0.7
    }
  }
};

let allocationChart;
let returnChart;
let marketState = {
  selic: 10.5,
  ipca12m: 4.1,
  source: "Premissas locais"
};
let sicrediState = {
  updatedAt: "",
  source: "Aguardando consulta",
  summary: "Consultando produtos e conteúdos públicos do Sicredi..."
};
let holdingCounter = 0;

const sicrediPages = [
  "https://www.sicredi.com.br/site/investimentos/",
  "https://www.sicredi.com.br/site/investimentos/renda-fixa/",
  "https://www.sicredi.com.br/site/investimentos/fundos-de-investimentos/",
  "https://www.sicredi.com.br/site/investimentos/renda-variavel/",
  "https://www.sicredi.com.br/site/investimentos/previdencia/"
];

function riskClass(risk) {
  return risk.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function getNumber(id) {
  const element = document.getElementById(id);
  if (element.classList.contains("currency-input")) return parseCurrency(element.value);
  return Number(element.value || 0);
}

function parseCurrency(value) {
  if (typeof value === "number") return value;
  const cleaned = String(value || "").replace(/[^\d,.-]/g, "").trim();
  if (!cleaned) return 0;
  if (cleaned.includes(",")) {
    return Number(cleaned.replace(/\./g, "").replace(",", ".")) || 0;
  }
  return Number(cleaned.replace(/\./g, "")) || 0;
}

function formatCurrencyValue(value) {
  return BRL.format(Number(value || 0));
}

function formatCurrencyInput(input) {
  input.value = formatCurrencyValue(parseCurrency(input.value));
}

function attachCurrencyEditing(input) {
  input.addEventListener("focus", () => {
    input.value = parseCurrency(input.value).toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    input.select();
  });
  input.addEventListener("blur", () => formatCurrencyInput(input));
}

function selectedProfile() {
  return profiles[document.getElementById("profile").value];
}

function selectedPersonType() {
  return document.getElementById("personType").value;
}

function eligibleInvestmentsForHoldings() {
  const personType = selectedPersonType();
  return investments.filter((item) => {
    if (personType === "pj") return !["lci", "lca", "prev"].includes(item.id);
    return true;
  });
}

function adjustedWeights(profile, personType) {
  const adjustments = personTypes[personType].adjustments;
  const weighted = Object.fromEntries(
    Object.entries(profile.weights).map(([id, weight]) => [id, weight * (adjustments[id] ?? 1)])
  );
  const total = Object.values(weighted).reduce((sum, weight) => sum + weight, 0);
  return Object.fromEntries(Object.entries(weighted).map(([id, weight]) => [id, total ? weight / total : 0]));
}

function suitabilityNote(item, personType) {
  if (personType === "pf") {
    if (item.id === "lci" || item.id === "lca") return "Adequado para PF pelo potencial de isencao de IR, respeitando prazo e liquidez.";
    if (item.id === "prev") return "Adequado para PF com objetivo de aposentadoria, sucessao ou planejamento tributario.";
    return "Adequado para PF conforme perfil, objetivo, horizonte e capacidade de suportar oscilacao.";
  }

  if (item.id === "prev") return "Nao priorizado para PJ nesta carteira; avaliar solucoes corporativas especificas caso existam.";
  if (item.id === "poupanca") return "Uso tatico para liquidez imediata, mas com peso reduzido por menor eficiencia de retorno.";
  if (item.id === "acoes") return "Exposicao limitada para nao comprometer caixa operacional e capital de giro.";
  return "Adequado para PJ por previsibilidade, diversificacao e gestao de liquidez.";
}

function currentHoldings() {
  return Array.from(document.querySelectorAll(".holding-row")).map((row) => {
    const productId = row.querySelector(".holding-product").value;
    const amount = parseCurrency(row.querySelector(".holding-amount").value);
    const returnRate = Number(row.querySelector(".holding-return").value || 0) / 100;
    return { productId, amount, returnRate };
  }).filter((row) => row.productId && row.amount > 0);
}

function currentHoldingByProduct() {
  return currentHoldings().reduce((map, row) => {
    if (!map[row.productId]) map[row.productId] = { amount: 0, weightedReturn: 0 };
    map[row.productId].amount += row.amount;
    map[row.productId].weightedReturn += row.amount * row.returnRate;
    return map;
  }, {});
}

function currentPortfolioTotal() {
  return currentHoldings().reduce((sum, row) => sum + row.amount, 0);
}

function weightedReturn(rows) {
  return rows.reduce((sum, row) => sum + row.weight * row.annualReturn, 0);
}

function taxableMonths(horizonMonths) {
  return Math.max(1, Number(horizonMonths || 12));
}

function irRule(item, personType, horizonMonths) {
  const months = taxableMonths(horizonMonths);
  const days = months * 30;

  if (item.id === "poupanca") {
    return { rate: 0, treatment: "Isento de IR sobre rendimento" };
  }

  if (personType === "pf" && (item.id === "lci" || item.id === "lca")) {
    return { rate: 0, treatment: "Isento para Pessoa Física" };
  }

  if (item.id === "acoes") {
    return { rate: 0.15, treatment: "Renda variável: 15% sobre ganho líquido estimado" };
  }

  if (item.id === "prev") {
    return { rate: 0.15, treatment: "Previdência: premissa simplificada de 15% sobre rendimento" };
  }

  if (days <= 180) return { rate: 0.225, treatment: "Tabela regressiva: até 180 dias" };
  if (days <= 360) return { rate: 0.20, treatment: "Tabela regressiva: 181 a 360 dias" };
  if (days <= 720) return { rate: 0.175, treatment: "Tabela regressiva: 361 a 720 dias" };
  return { rate: 0.15, treatment: "Tabela regressiva: acima de 720 dias" };
}

function periodGrossReturn(item, horizonMonths) {
  return Math.pow(1 + item.annualReturn, taxableMonths(horizonMonths) / 12) - 1;
}

function enrichTaxFields(rows) {
  const personType = selectedPersonType();
  const horizon = getNumber("horizon");
  return rows.map((row) => {
    const grossRate = periodGrossReturn(row, horizon);
    const tax = irRule(row, personType, horizon);
    const grossValue = row.amount * grossRate;
    const taxValue = Math.max(0, grossValue * tax.rate);
    const netValue = grossValue - taxValue;
    const netRatePeriod = row.amount ? netValue / row.amount : 0;
    const netAnnualRate = Math.pow(1 + netRatePeriod, 12 / taxableMonths(horizon)) - 1;
    return { ...row, grossRate, grossValue, taxRate: tax.rate, taxTreatment: tax.treatment, taxValue, netValue, netRatePeriod, netAnnualRate };
  });
}

function weightedNetAnnualReturn(rows) {
  return rows.reduce((sum, row) => sum + row.weight * row.netAnnualRate, 0);
}

function weightedRisk(rows) {
  const score = rows.reduce((sum, row) => sum + row.weight * riskRank[row.risk], 0);
  if (score >= 2.15) return "Alto";
  if (score >= 1.45) return "Médio";
  return "Baixo";
}

function buildRows() {
  const profile = selectedProfile();
  const personType = selectedPersonType();
  const amount = getNumber("amount") + currentPortfolioTotal();
  const currentMap = currentHoldingByProduct();
  const weights = adjustedWeights(profile, personType);
  return investments
    .map((item) => ({
      ...item,
      weight: weights[item.id] || 0,
      amount: amount * (weights[item.id] || 0),
      currentAmount: currentMap[item.id]?.amount || 0,
      currentReturn: currentMap[item.id]?.amount ? currentMap[item.id].weightedReturn / currentMap[item.id].amount : null,
      suitability: suitabilityNote(item, personType)
    }))
    .filter((item) => item.weight > 0 || item.currentAmount > 0)
    .sort((a, b) => riskRank[b.risk] - riskRank[a.risk] || b.weight - a.weight);
}

function portfolioMonthly(rows) {
  return monthLabels.map((_, index) => {
    return rows.reduce((sum, row) => sum + row.weight * (row.monthly[index] / 100), 0);
  });
}

function movementLabel(delta) {
  const tolerance = 1;
  if (delta > tolerance) return `<span class="movement buy">Comprar ${BRL.format(delta)}</span>`;
  if (delta < -tolerance) return `<span class="movement sell">Reduzir ${BRL.format(Math.abs(delta))}</span>`;
  return `<span class="movement keep">Manter</span>`;
}

function updateSummary(rows) {
  const profile = selectedProfile();
  const horizon = getNumber("horizon");
  const monthlyContribution = getNumber("monthlyContribution");
  const newMoney = getNumber("amount");
  const currentTotal = currentPortfolioTotal();
  const amount = newMoney + currentTotal;
  const annual = weightedReturn(rows);
  const netAnnual = weightedNetAnnualReturn(rows);
  const monthlyRate = Math.pow(1 + netAnnual, 1 / 12) - 1;
  let futureValue = amount;
  for (let i = 0; i < horizon; i += 1) {
    futureValue = futureValue * (1 + monthlyRate) + monthlyContribution;
  }
  const projectedNetReturn = rows.reduce((sum, row) => sum + row.netValue, 0);

  document.getElementById("reportTitle").textContent = `${profile.title} - ${personTypes[selectedPersonType()].label}`;
  document.getElementById("portfolioReturn").textContent = PCT.format(annual);
  document.getElementById("portfolioNetValue").textContent = BRL.format(projectedNetReturn);
  document.getElementById("portfolioRisk").textContent = weightedRisk(rows);
  document.getElementById("suitabilityType").textContent = personTypes[selectedPersonType()].badge;
  document.getElementById("totalAllocated").textContent = `${BRL.format(currentTotal)} atuais + ${BRL.format(newMoney)} novos | ${BRL.format(futureValue)} projetados em ${horizon} meses`;
}

function updateAllocationTable(rows) {
  const body = document.getElementById("allocationRows");
  body.innerHTML = rows.map((row) => `
    <tr>
      <td><strong>${row.name}</strong><br><small>Liquidez: ${row.liquidity}</small></td>
      <td><strong>${row.category}</strong><br><small>Produto alocado: ${row.name}</small></td>
      <td><span class="risk ${riskClass(row.risk)}">${row.risk}</span></td>
      <td>${PCT.format(row.weight)}</td>
      <td>${BRL.format(row.amount)}</td>
      <td>${BRL.format(row.currentAmount)}</td>
      <td>${movementLabel(row.amount - row.currentAmount)}</td>
      <td>${row.currentReturn === null ? "Novo" : PCT.format(row.currentReturn)}</td>
      <td>${PCT.format(row.annualReturn)}</td>
      <td>${PCT.format(row.netAnnualRate)}</td>
      <td>${BRL.format(row.netValue)}</td>
      <td>${row.suitability}</td>
      <td>${row.comment}</td>
    </tr>
  `).join("");
}

function updateTaxTable(rows) {
  const body = document.getElementById("taxRows");
  body.innerHTML = rows.map((row) => `
    <tr>
      <td><strong>${row.name}</strong></td>
      <td>${row.taxTreatment}</td>
      <td>${PCT.format(row.taxRate)}</td>
      <td>${BRL.format(row.grossValue)}</td>
      <td>${BRL.format(row.taxValue)}</td>
      <td>${PCT.format(row.grossRate)}</td>
      <td>${PCT.format(row.netRatePeriod)}</td>
    </tr>
  `).join("");
}

function updateMonthlyTable(rows) {
  document.getElementById("monthlyHead").innerHTML = `
    <tr>
      <th>Investimento</th>
      ${monthLabels.map((label) => `<th>${label}</th>`).join("")}
    </tr>
  `;

  document.getElementById("monthlyRows").innerHTML = rows.map((row) => `
    <tr>
      <td><strong>${row.name}</strong></td>
      ${row.monthly.map((value) => `<td>${value.toFixed(2).replace(".", ",")}%</td>`).join("")}
    </tr>
  `).join("");
}

function updateComments(rows) {
  const profile = selectedProfile();
  const personType = selectedPersonType();
  const typeConfig = personTypes[personType];
  const annual = weightedReturn(rows);
  const netAnnual = weightedNetAnnualReturn(rows);
  const variableWeight = rows.filter((row) => row.risk === "Alto").reduce((sum, row) => sum + row.weight, 0);
  const fixedWeight = rows.filter((row) => row.category === "Renda Fixa" || row.category === "Poupança").reduce((sum, row) => sum + row.weight, 0);

  document.getElementById("economicScenario").textContent =
    `Com Selic em torno de ${marketState.selic.toFixed(2).replace(".", ",")}% a.a. e IPCA 12m próximo de ${marketState.ipca12m.toFixed(2).replace(".", ",")}%, a carteira favorece ativos pós-fixados no curto prazo. Em até 24 meses, o cenário-base considera queda gradual de juros, o que pode beneficiar fundos de renda fixa e ativos de maior duration, mantendo caixa para rebalanceamentos.`;

  document.getElementById("politicalScenario").textContent =
    "No Brasil, a sensibilidade principal está em fiscal, inflação de serviços, decisões do Banco Central e tramitação de pautas econômicas. No exterior, juros dos EUA, crescimento global, commodities e tensões geopolíticas podem afetar câmbio, bolsa e prêmio de risco local.";

  document.getElementById("riskReturnComment").textContent =
    `${profile.thesis} ${typeConfig.suitability} A carteira tem ${PCT.format(fixedWeight)} em instrumentos defensivos e ${PCT.format(variableWeight)} em renda variável, com retorno bruto projetado de ${PCT.format(annual)} em 12 meses e retorno líquido estimado de ${PCT.format(netAnnual)} a.a. O rebalanceamento deve ser revisado quando algum bloco se afastar mais de 5 p.p. do peso recomendado.`;
}

function drawCharts(rows) {
  const allocationCtx = document.getElementById("allocationChart");
  const returnCtx = document.getElementById("returnChart");
  const allocationLabels = rows.map((row) => row.name);
  const allocationData = rows.map((row) => Math.round(row.weight * 10000) / 100);
  const monthly = portfolioMonthly(rows).map((value) => Math.round(value * 10000) / 100);

  allocationChart?.destroy();
  returnChart?.destroy();

  allocationChart = new Chart(allocationCtx, {
    type: "doughnut",
    data: {
      labels: allocationLabels,
      datasets: [{
        data: allocationData,
        backgroundColor: ["#b94444", "#d98b16", "#316c9e", "#3fa56f", "#23624e", "#c8df52", "#6f8f7d", "#94b7a6"],
        borderWidth: 2,
        borderColor: "#fff"
      }]
    },
    options: {
      plugins: { legend: { position: "bottom", labels: { boxWidth: 12 } } },
      cutout: "62%"
    }
  });

  returnChart = new Chart(returnCtx, {
    type: "bar",
    data: {
      labels: monthLabels,
      datasets: [{
        label: "Carteira",
        data: monthly,
        backgroundColor: "#23624e",
        borderRadius: 4
      }]
    },
    options: {
      scales: {
        y: { ticks: { callback: (value) => `${value}%` } }
      },
      plugins: { legend: { display: false } }
    }
  });
}

function rebalance() {
  const rows = enrichTaxFields(buildRows());
  updateSummary(rows);
  updateAllocationTable(rows);
  updateMonthlyTable(rows);
  updateTaxTable(rows);
  updateComments(rows);
  drawCharts(rows);
}

function renderHoldingOptions(selectedId = "") {
  return eligibleInvestmentsForHoldings().map((item) => {
    const selected = item.id === selectedId ? "selected" : "";
    return `<option value="${item.id}" ${selected}>${item.name}</option>`;
  }).join("");
}

function addHolding(productId = "", amount = "", returnRate = "") {
  const wrapper = document.getElementById("holdingsRows");
  const row = document.createElement("div");
  row.className = "holding-row";
  row.dataset.id = `holding-${holdingCounter += 1}`;
  const fallbackProduct = productId || eligibleInvestmentsForHoldings()[0]?.id || "";
  row.innerHTML = `
    <select class="holding-product" aria-label="Produto atual">${renderHoldingOptions(fallbackProduct)}</select>
    <input class="holding-amount currency-input" type="text" inputmode="decimal" value="${amount ? formatCurrencyValue(amount) : ""}" placeholder="R$ 0,00" aria-label="Valor atual" />
    <input class="holding-return" type="number" step="0.01" value="${returnRate}" placeholder="% 12m" aria-label="Rentabilidade atual em 12 meses" />
    <button class="remove-holding" type="button" aria-label="Remover investimento">×</button>
  `;
  row.querySelector(".remove-holding").addEventListener("click", () => {
    row.remove();
    rebalance();
  });
  row.querySelectorAll("input, select").forEach((input) => {
    if (input.classList.contains("currency-input")) attachCurrencyEditing(input);
    input.addEventListener("input", rebalance);
    input.addEventListener("change", () => {
      if (input.classList.contains("currency-input")) formatCurrencyInput(input);
      rebalance();
    });
  });
  wrapper.appendChild(row);
  rebalance();
}

function refreshHoldingProductOptions() {
  const eligible = eligibleInvestmentsForHoldings();
  document.querySelectorAll(".holding-product").forEach((select) => {
    const current = eligible.some((item) => item.id === select.value) ? select.value : eligible[0]?.id || "";
    select.innerHTML = renderHoldingOptions(current);
  });
}

async function fetchBcbSeries(code, days = 420) {
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - days);
  const formatDate = (date) => date.toLocaleDateString("pt-BR");
  const url = `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${code}/dados?formato=json&dataInicial=${formatDate(start)}&dataFinal=${formatDate(end)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("BCB indisponível");
  return response.json();
}

async function fetchWithTimeout(url, timeout = 9000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error("Fonte indisponivel");
    return response.text();
  } finally {
    clearTimeout(timer);
  }
}

function analyzeSicrediText(text) {
  const normalized = text.toLowerCase();
  const found = investments
    .filter((item) => normalized.includes(item.name.toLowerCase().split(" / ")[0]) || normalized.includes(item.category.toLowerCase()))
    .map((item) => item.category)
    .filter((value, index, list) => list.indexOf(value) === index);
  const fgcoop = normalized.includes("fgcoop") || normalized.includes("fundo garantidor");
  const liquidity = normalized.includes("liquidez");
  return {
    found,
    fgcoop,
    liquidity
  };
}

async function updateSicrediData() {
  const status = document.getElementById("sicrediScenario");
  status.textContent = "Consultando produtos e conteúdos públicos do Sicredi agora...";
  try {
    const texts = await Promise.all(
      sicrediPages.map((url) => fetchWithTimeout(`https://r.jina.ai/http://r.jina.ai/http://${url}`, 12000).catch(() => ""))
    );
    const fullText = texts.join("\n");
    if (fullText.trim().length < 200) throw new Error("Conteudo insuficiente");
    const analysis = analyzeSicrediText(fullText);
    const foundText = analysis.found.length ? analysis.found.join(", ") : "produtos de investimentos";
    sicrediState = {
      updatedAt: new Date().toLocaleString("pt-BR"),
      source: "Sicredi",
      summary:
        `Consulta em tempo real ao site do Sicredi realizada em ${new Date().toLocaleString("pt-BR")}. ` +
        `Foram identificadas referencias a ${foundText}. ` +
        `${analysis.fgcoop ? "O conteudo publico menciona garantia/FGCoop para renda fixa. " : ""}` +
        `${analysis.liquidity ? "A analise encontrou mencoes a liquidez e carencia, usadas nos comentarios de adequacao." : ""}`
    };
  } catch (error) {
    sicrediState = {
      updatedAt: new Date().toLocaleString("pt-BR"),
      source: "Categorias locais + links Sicredi",
      summary:
        "Nao foi possivel ler o site do Sicredi em tempo real nesta consulta, possivelmente por indisponibilidade, CORS ou tempo de resposta. O app manteve a analise com as categorias publicas ja mapeadas do Sicredi e deve ser reconsultado antes de formalizar a recomendacao."
    };
  }
  status.textContent = sicrediState.summary;
}

async function runFullConsultation() {
  rebalance();
  await updateSicrediData();
  rebalance();
}

async function updateMarketData() {
  try {
    const [selic, ipca] = await Promise.all([fetchBcbSeries(432, 60), fetchBcbSeries(433, 420)]);
    const lastSelic = selic.at(-1);
    const ipca12m = ipca.slice(-12).reduce((acc, item) => acc * (1 + Number(item.valor) / 100), 1) - 1;
    marketState = {
      selic: Number(lastSelic.valor),
      ipca12m: ipca12m * 100,
      source: "Banco Central do Brasil"
    };
    document.getElementById("selicValue").textContent = `${marketState.selic.toFixed(2).replace(".", ",")}% a.a.`;
    document.getElementById("ipcaValue").textContent = `${marketState.ipca12m.toFixed(2).replace(".", ",")}%`;
    document.getElementById("marketUpdated").textContent = lastSelic.data;
  } catch (error) {
    document.getElementById("selicValue").textContent = `${marketState.selic.toFixed(2).replace(".", ",")}% a.a.`;
    document.getElementById("ipcaValue").textContent = `${marketState.ipca12m.toFixed(2).replace(".", ",")}%`;
    document.getElementById("marketUpdated").textContent = "Premissa local";
  } finally {
    rebalance();
  }
}

async function generatePdf() {
  const button = document.getElementById("pdfBtn");
  const report = document.getElementById("report");
  button.disabled = true;
  button.textContent = "Gerando...";
  try {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 8;
    const imageWidth = pageWidth - margin * 2;
    let y = margin;

    const addFooter = () => {
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(8);
      pdf.setTextColor(80, 92, 86);
      pdf.text("Rentabilidade passada não garante a rentabilidade futura.", margin, pageHeight - 5);
      pdf.setTextColor(0, 0, 0);
    };

    const addTitle = () => {
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(11);
      pdf.text("Relatório organizado do maior risco ao menor risco", margin, y);
      y += 7;
    };

    const addElement = async (element, options = {}) => {
      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: "#fbfcf8",
        scrollX: 0,
        scrollY: 0,
        windowWidth: Math.max(document.documentElement.scrollWidth, element.scrollWidth)
      });
      const imageData = canvas.toDataURL("image/png");
      const imageHeight = (canvas.height * imageWidth) / canvas.width;
      const blockHeight = Math.min(imageHeight, pageHeight - margin * 2);

      if (y + blockHeight > pageHeight - 12) {
        addFooter();
        pdf.addPage();
        y = margin;
      }

      if (imageHeight <= pageHeight - margin * 2) {
        pdf.addImage(imageData, "PNG", margin, y, imageWidth, imageHeight);
        y += imageHeight + (options.gap ?? 6);
        return;
      }

      let sourceY = 0;
      const pageCanvasHeight = Math.floor((pageHeight - margin * 2) * canvas.width / imageWidth);
      while (sourceY < canvas.height) {
        if (y > margin) {
          addFooter();
          pdf.addPage();
          y = margin;
        }
        const sliceHeight = Math.min(pageCanvasHeight, canvas.height - sourceY);
        const sliceCanvas = document.createElement("canvas");
        sliceCanvas.width = canvas.width;
        sliceCanvas.height = sliceHeight;
        const ctx = sliceCanvas.getContext("2d");
        ctx.drawImage(canvas, 0, sourceY, canvas.width, sliceHeight, 0, 0, canvas.width, sliceHeight);
        const sliceImage = sliceCanvas.toDataURL("image/png");
        const slicePdfHeight = (sliceHeight * imageWidth) / canvas.width;
        pdf.addImage(sliceImage, "PNG", margin, y, imageWidth, slicePdfHeight);
        sourceY += sliceHeight;
        y += slicePdfHeight + (options.gap ?? 0);
      }
      y += options.gap ?? 6;
    };

    const addTableByRows = async (tableWrap) => {
      const table = tableWrap.querySelector("table");
      const thead = table.querySelector("thead");
      const rows = Array.from(table.querySelectorAll("tbody tr"));
      const chunkSize = tableWrap.classList.contains("compact") ? 10 : 5;
      for (let i = 0; i < rows.length; i += chunkSize) {
        const cloneWrap = document.createElement("div");
        cloneWrap.className = tableWrap.className;
        cloneWrap.style.position = "fixed";
        cloneWrap.style.left = "-10000px";
        cloneWrap.style.top = "0";
        cloneWrap.style.width = `${tableWrap.scrollWidth}px`;
        cloneWrap.style.background = "#fbfcf8";
        const cloneTable = document.createElement("table");
        cloneTable.appendChild(thead.cloneNode(true));
        const tbody = document.createElement("tbody");
        rows.slice(i, i + chunkSize).forEach((row) => tbody.appendChild(row.cloneNode(true)));
        cloneTable.appendChild(tbody);
        cloneWrap.appendChild(cloneTable);
        document.body.appendChild(cloneWrap);
        await addElement(cloneWrap, { gap: 5 });
        cloneWrap.remove();
      }
    };

    addTitle();
    const sections = Array.from(report.children);
    for (const section of sections) {
      if (section.classList.contains("table-wrap")) {
        await addTableByRows(section);
      } else {
        await addElement(section);
      }
    }
    addFooter();

    const name = document.getElementById("investorName").value.trim() || "associado";
    const cleanName = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
    pdf.save(`carteira-recomendada-${cleanName}.pdf`);
  } finally {
    button.disabled = false;
    button.textContent = "Gerar PDF";
  }
}

document.getElementById("rebalanceBtn").addEventListener("click", runFullConsultation);
document.getElementById("pdfBtn").addEventListener("click", generatePdf);
document.getElementById("addHoldingBtn").addEventListener("click", () => addHolding());
["amount", "personType", "profile", "horizon", "monthlyContribution", "investorName"].forEach((id) => {
  const element = document.getElementById(id);
  if (element.classList.contains("currency-input")) attachCurrencyEditing(element);
  const handler = () => {
    if (id === "personType") refreshHoldingProductOptions();
    rebalance();
  };
  element.addEventListener("input", handler);
  element.addEventListener("change", () => {
    if (element.classList.contains("currency-input")) formatCurrencyInput(element);
    handler();
  });
});

document.querySelectorAll(".currency-input").forEach(formatCurrencyInput);

updateMarketData();
addHolding("rdc_pos", "", "");
updateSicrediData();
