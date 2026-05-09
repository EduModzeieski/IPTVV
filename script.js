const CUSTO_FIXO = 10;

const dadosIniciais = {
  revendedor1: [
    { nome: "Raquel25", valor: 30, vencimento: "2026-05-13T21:21" },
    { nome: "Cristianguissone25", valor: 30, vencimento: "2026-05-18T18:06" },
    { nome: "SuelenSoares25", valor: 30, vencimento: "2026-05-18T18:18" },
    { nome: "Joaobatista26", valor: 30, vencimento: "2026-05-18T18:28" },
    { nome: "DeboraSilva25", valor: 30, vencimento: "2026-05-21T20:58" },
    { nome: "ConceicaoBotelho25", valor: 30, vencimento: "2026-05-21T23:49" },
    { nome: "conceicaoBotelho26", valor: 30, vencimento: "2026-05-28T21:20" },
    { nome: "FabioAlbiero025", valor: 30, vencimento: "2026-05-29T11:50" },
    { nome: "Fabio25iptv", valor: 30, vencimento: "2026-06-01T16:52" },
    { nome: "AlexSandro25", valor: 30, vencimento: "2026-06-01T17:05" },
    { nome: "Henri25iptv2", valor: 30, vencimento: "2026-06-02T16:30" },
    { nome: "Leandro25iptv", valor: 30, vencimento: "2026-06-02T21:42" },
    { nome: "Alessandro25iptv", valor: 30, vencimento: "2026-06-05T20:13" },
    { nome: "Paulorattes25", valor: 30, vencimento: "2026-06-09T07:39" },
    { nome: "DorisMonteiro25", valor: 30, vencimento: "2026-06-10T15:53" },
    { nome: "Arisantos25", valor: 30, vencimento: "2026-06-12T18:30" }
  ],

  revendedor2: [
    { nome: "IgorManske22", valor: 30, vencimento: "2026-05-09T19:36" },
    { nome: "ClaudioBataiolinovo", valor: 30, vencimento: "2026-05-10T22:26" },
    { nome: "ClaudioBataioli22", valor: 30, vencimento: "2026-05-10T22:27" },
    { nome: "Viniciuzanela", valor: 30, vencimento: "2026-05-10T22:29" },
    { nome: "Jayro22iptv", valor: 30, vencimento: "2026-05-11T06:51" },
    { nome: "RenataValei22", valor: 30, vencimento: "2026-05-11T14:57" },
    { nome: "CarlosMoura12", valor: 30, vencimento: "2026-05-11T18:46" },
    { nome: "MarceloRamos22", valor: 30, vencimento: "2026-05-11T19:47" },
    { nome: "Keli220", valor: 30, vencimento: "2026-05-11T22:30" },
    { nome: "JussaraLopes10", valor: 30, vencimento: "2026-05-12T20:25" },
    { nome: "tioadaoiptv", valor: 30, vencimento: "2026-05-13T21:02" },
    { nome: "TainaMoura22", valor: 30, vencimento: "2026-05-13T21:06" },
    { nome: "LeandroVieira21", valor: 30, vencimento: "2026-05-13T21:11" },
    { nome: "LeandroVieira22", valor: 30, vencimento: "2026-05-13T21:11" },
    { nome: "LeandroVieira20", valor: 30, vencimento: "2026-05-13T21:20" },
    { nome: "matheuscanoas1", valor: 30, vencimento: "2026-05-14T12:29" },
    { nome: "Camila1022seeli", valor: 30, vencimento: "2026-05-14T19:25" },
    { nome: "Jorgeirmaosheila1", valor: 30, vencimento: "2026-05-14T20:17" },
    { nome: "Jorgeirmaosheila", valor: 30, vencimento: "2026-05-14T20:18" },
    { nome: "Valeiptv10", valor: 30, vencimento: "2026-05-15T08:43" },
    { nome: "ColoradoSantoInacio", valor: 30, vencimento: "2026-05-15T08:44" },
    { nome: "Dudiptv22", valor: 30, vencimento: "2026-05-15T12:01" },
    { nome: "Anacristina11", valor: 30, vencimento: "2026-05-15T15:54" },
    { nome: "Caiqueiptv22", valor: 30, vencimento: "2026-05-15T16:07" },
    { nome: "AndreSevero16", valor: 30, vencimento: "2026-05-15T20:24" },
    { nome: "Paigersonboto", valor: 30, vencimento: "2026-05-16T17:53" },
    { nome: "LuisPaiRafaele", valor: 30, vencimento: "2026-05-16T18:05" },
    { nome: "SilvioJRiptv21", valor: 30, vencimento: "2026-05-16T20:19" },
    { nome: "AdemirBrito50", valor: 30, vencimento: "2026-05-16T21:06" },
    { nome: "GersonAdemar22", valor: 30, vencimento: "2026-05-17T07:45" },
    { nome: "Nilsaiptv10", valor: 30, vencimento: "2026-05-17T20:19" },
    { nome: "PauloVermute", valor: 30, vencimento: "2026-05-17T20:25" },
    { nome: "LucasCarvalho22", valor: 30, vencimento: "2026-05-17T20:35" },
    { nome: "LeonelVieira22", valor: 30, vencimento: "2026-05-17T21:58" },
    { nome: "LeonelVieira21", valor: 30, vencimento: "2026-05-17T21:58" },
    { nome: "magnomecan10", valor: 30, vencimento: "2026-05-18T05:34" },
    { nome: "edsoncanoas", valor: 30, vencimento: "2026-05-18T09:28" },
    { nome: "MarileneMarcos22", valor: 30, vencimento: "2026-05-18T14:01" },
    { nome: "SilvioJRpai", valor: 30, vencimento: "2026-05-18T18:17" },
    { nome: "EsmaelOliveira", valor: 30, vencimento: "2026-05-18T19:35" },
    { nome: "DouglasIptv50", valor: 30, vencimento: "2026-05-18T20:44" },
    { nome: "Wagneriptv", valor: 30, vencimento: "2026-05-19T10:35" },
    { nome: "Edu10Iptv", valor: 30, vencimento: "2026-05-19T13:04" },
    { nome: "Edinhoiptv10", valor: 30, vencimento: "2026-05-20T18:01" },
    { nome: "HendrigoZan22", valor: 30, vencimento: "2026-05-20T21:09" },
    { nome: "Leandro10ete", valor: 30, vencimento: "2026-05-21T17:54" },
    { nome: "LucasMadri22", valor: 30, vencimento: "2026-05-21T18:31" },
    { nome: "VinicioCostaiptv10", valor: 30, vencimento: "2026-05-21T19:31" },
    { nome: "RicardoSaoLeo12", valor: 30, vencimento: "2026-05-21T20:04" },
    { nome: "RafaelAvilateste", valor: 30, vencimento: "2026-05-21T21:05" },
    { nome: "CleberFarias23", valor: 30, vencimento: "2026-05-22T17:06" },
    { nome: "Armando10Schutz", valor: 30, vencimento: "2026-05-22T17:52" },
    { nome: "FelipePassos23", valor: 30, vencimento: "2026-05-22T22:51" },
    { nome: "Rosangela22", valor: 30, vencimento: "2026-05-23T17:02" },
    { nome: "Allison22iptv", valor: 30, vencimento: "2026-05-23T20:21" },
    { nome: "JonasGesso22", valor: 30, vencimento: "2026-05-23T21:30" },
    { nome: "Mecanfusca10", valor: 30, vencimento: "2026-05-23T21:50" },
    { nome: "Leandrogenroiptv", valor: 30, vencimento: "2026-05-23T21:57" },
    { nome: "PauloHipolito22", valor: 30, vencimento: "2026-05-24T11:47" },
    { nome: "Carlos1Canoas", valor: 30, vencimento: "2026-05-24T18:21" },
    { nome: "Rafaeliptv12", valor: 30, vencimento: "2026-05-24T19:18" },
    { nome: "Rafaeliptv11", valor: 30, vencimento: "2026-05-24T19:19" },
    { nome: "Casaminga12", valor: 30, vencimento: "2026-05-24T19:20" },
    { nome: "Valmorlfloresiptv", valor: 30, vencimento: "2026-05-24T20:09" },
    { nome: "CristianoSoares22", valor: 30, vencimento: "2026-05-24T20:32" },
    { nome: "CeninhaMarieli", valor: 30, vencimento: "2026-05-24T20:40" },
    { nome: "Eduardoiptv100", valor: 30, vencimento: "2026-05-25T16:06" },
    { nome: "ClodoaldoRefap", valor: 30, vencimento: "2026-05-25T18:27" },
    { nome: "Andreferoliveira1", valor: 30, vencimento: "2026-05-25T20:36" },
    { nome: "Douglas501", valor: 30, vencimento: "2026-05-26T13:13" },
    { nome: "Dalvaniptv21", valor: 30, vencimento: "2026-05-26T16:59" },
    { nome: "OrdileiRefap22", valor: 30, vencimento: "2026-05-26T20:50" },
    { nome: "Maerogeriptv", valor: 30, vencimento: "2026-05-26T21:13" },
    { nome: "Darlemiptv22", valor: 30, vencimento: "2026-05-26T22:01" },
    { nome: "NeriJacques22", valor: 30, vencimento: "2026-05-26T22:42" },
    { nome: "wellington22iptv", valor: 30, vencimento: "2026-05-27T09:25" },
    { nome: "CristianoSoares23", valor: 30, vencimento: "2026-05-27T17:47" },
    { nome: "Camilaseelingiptv", valor: 30, vencimento: "2026-05-27T18:07" },
    { nome: "EmersonMartins22", valor: 30, vencimento: "2026-05-27T18:49" },
    { nome: "AmandaLopes11", valor: 30, vencimento: "2026-05-28T10:29" },
    { nome: "Thiagopeixoto23", valor: 30, vencimento: "2026-05-28T12:26" },
    { nome: "ThiagoPeixoto2", valor: 30, vencimento: "2026-05-28T12:26" },
    { nome: "Douglasiptv10", valor: 30, vencimento: "2026-05-28T15:11" },
    { nome: "LucasGarbin22", valor: 30, vencimento: "2026-05-28T19:53" },
    { nome: "Moises22iptv", valor: 30, vencimento: "2026-05-28T20:24" },
    { nome: "MiltonSoares22", valor: 30, vencimento: "2026-05-29T14:02" },
    { nome: "gilmariptv10", valor: 30, vencimento: "2026-05-29T17:06" },
    { nome: "Fernandoiptv10", valor: 30, vencimento: "2026-05-29T19:09" },
    { nome: "Claudioferreira10", valor: 30, vencimento: "2026-05-29T19:11" },
    { nome: "Fernandoiptv220", valor: 30, vencimento: "2026-05-29T21:14" },
    { nome: "JulianoBarros22", valor: 30, vencimento: "2026-05-29T21:44" },
    { nome: "IngridGabriel22", valor: 30, vencimento: "2026-05-30T18:09" },
    { nome: "EdgarPrimavera22", valor: 30, vencimento: "2026-05-30T18:45" },
    { nome: "SoniaJosefina10", valor: 30, vencimento: "2026-05-30T18:46" },
    { nome: "CleberFarias22", valor: 30, vencimento: "2026-05-30T19:23" },
    { nome: "PauloMaroco1", valor: 30, vencimento: "2026-06-01T12:35" },
    { nome: "PauloRicardo220", valor: 30, vencimento: "2026-06-01T17:43" },
    { nome: "Marcoiptv44", valor: 30, vencimento: "2026-06-01T18:47" },
    { nome: "Tioclaudioiptv", valor: 30, vencimento: "2026-06-01T19:02" },
    { nome: "Almiriptvgremio", valor: 30, vencimento: "2026-06-02T14:28" },
    { nome: "KevinGerhard22", valor: 30, vencimento: "2026-06-02T20:38" },
    { nome: "Eromsogroaugusto", valor: 30, vencimento: "2026-06-02T20:49" },
    { nome: "PauloAugusto21", valor: 30, vencimento: "2026-06-02T20:49" },
    { nome: "Daiane10iptv1", valor: 30, vencimento: "2026-06-03T09:26" },
    { nome: "MaiaraRibeiro22", valor: 30, vencimento: "2026-06-03T15:38" },
    { nome: "Gilsoniptv223", valor: 30, vencimento: "2026-06-04T07:16" },
    { nome: "Mariliptv22", valor: 30, vencimento: "2026-06-04T18:11" },
    { nome: "LucasRefap22", valor: 30, vencimento: "2026-06-04T18:41" },
    { nome: "Rafaiptv11", valor: 30, vencimento: "2026-06-04T21:04" },
    { nome: "Alessandroeteiptv", valor: 30, vencimento: "2026-06-04T21:42" },
    { nome: "Douglasiptv11", valor: 30, vencimento: "2026-06-05T12:25" },
    { nome: "RobertoLangaro22", valor: 30, vencimento: "2026-06-05T12:26" },
    { nome: "MarcioCassel10", valor: 30, vencimento: "2026-06-05T18:03" },
    { nome: "Veraiptv22", valor: 30, vencimento: "2026-06-05T18:09" },
    { nome: "CesarIptv22", valor: 30, vencimento: "2026-06-05T19:03" },
    { nome: "CasaminhaSala", valor: 30, vencimento: "2026-06-05T19:17" },
    { nome: "vagnersaoleoiptv", valor: 30, vencimento: "2026-06-05T20:26" },
    { nome: "Antonioluiscelante", valor: 30, vencimento: "2026-06-05T21:42" },
    { nome: "Marquinhos22iptv", valor: 30, vencimento: "2026-06-06T07:18" },
    { nome: "JorgeLuis22", valor: 30, vencimento: "2026-06-06T14:47" },
    { nome: "JonataMoura22", valor: 30, vencimento: "2026-06-06T14:48" },
    { nome: "JoaoBatista022", valor: 30, vencimento: "2026-06-06T21:21" },
    { nome: "SalatielIPTV10", valor: 30, vencimento: "2026-06-06T22:01" },
    { nome: "Francielly22", valor: 30, vencimento: "2026-06-06T22:03" },
    { nome: "Joaocarlosiptv10", valor: 30, vencimento: "2026-06-06T22:13" },
    { nome: "sergioiptv20", valor: 30, vencimento: "2026-06-07T17:27" },
    { nome: "LucasRefapai", valor: 30, vencimento: "2026-06-07T17:47" },
    { nome: "Iltoniptv23", valor: 30, vencimento: "2026-06-07T20:52" },
    { nome: "Beatriz22iptv", valor: 30, vencimento: "2026-06-08T06:17" },
    { nome: "FredericoMatte10", valor: 30, vencimento: "2026-06-08T07:52" },
    { nome: "GelsonBoto22", valor: 30, vencimento: "2026-06-08T19:19" },
    { nome: "EdsonAnselmo10", valor: 30, vencimento: "2026-06-08T21:04" },
    { nome: "Diegoiptv101", valor: 30, vencimento: "2026-06-08T21:34" },
    { nome: "Diegoiptv10", valor: 30, vencimento: "2026-06-08T21:35" },
    { nome: "jonathanazevedoiptv", valor: 30, vencimento: "2026-06-08T21:42" },
    { nome: "MarcioSandra22", valor: 30, vencimento: "2026-06-08T22:24" },
    { nome: "Kareniptv22", valor: 30, vencimento: "2026-06-09T07:42" },
    { nome: "andreicristianiptv", valor: 30, vencimento: "2026-06-09T08:12" },
    { nome: "Iltoniptv22", valor: 30, vencimento: "2026-06-09T08:13" },
    { nome: "jeferson1iptv", valor: 30, vencimento: "2026-06-09T08:48" },
    { nome: "Danieliiprv22", valor: 30, vencimento: "2026-06-10T12:14" },
    { nome: "jonathanazevedomae", valor: 30, vencimento: "2026-06-10T19:41" },
    { nome: "Luciane22iptv", valor: 30, vencimento: "2026-06-11T09:39" },
    { nome: "LucasMadri23", valor: 30, vencimento: "2026-06-11T20:20" },
    { nome: "erlimaejader", valor: 30, vencimento: "2026-06-11T20:31" },
    { nome: "Joelbotafogolptv", valor: 30, vencimento: "2026-06-12T21:05" },
    { nome: "Bolacha22", valor: 30, vencimento: "2026-06-15T05:55" },
    { nome: "Marcosiptv2", valor: 30, vencimento: "2026-06-17T20:14" },
    { nome: "claudiodielavi", valor: 30, vencimento: "2026-07-06T20:10" }
  ],

  revendedor3: [
    { nome: "ThiagoFerragem", valor: 30, vencimento: "2026-05-18T13:26" },
    { nome: "Tiagoiptv10", valor: 30, vencimento: "2026-05-18T21:27" },
    { nome: "NereuGomes22", valor: 30, vencimento: "2026-05-24T19:18" },
    { nome: "RodrigoPaganiptv", valor: 30, vencimento: "2026-05-25T18:09" },
    { nome: "Saimon22novo", valor: 30, vencimento: "2026-05-26T20:16" },
    { nome: "SaimonPai11", valor: 30, vencimento: "2026-05-26T20:17" },
    { nome: "Thiago22Simon", valor: 30, vencimento: "2026-05-28T21:52" },
    { nome: "Aurelioiptv1", valor: 30, vencimento: "2026-06-04T21:40" },
    { nome: "MagnumCardoso", valor: 30, vencimento: "2026-06-05T19:46" },
    { nome: "Thiago23Simon", valor: 30, vencimento: "2026-06-07T21:43" },
    { nome: "MikeTexian", valor: 30, vencimento: "2026-06-09T09:32" },
    { nome: "Vinicius200", valor: 30, vencimento: "2026-06-12T18:26" },
    { nome: "GilbertoMoreira22", valor: 30, vencimento: "2026-06-12T19:12" },
    { nome: "ElisandroBarbeiro10", valor: 30, vencimento: "2026-06-21T20:03" }
  ]
};

function iniciarDados() {
  if (!localStorage.getItem("sistemaClientes")) {
    localStorage.setItem("sistemaClientes", JSON.stringify(dadosIniciais));
  }
}

function pegarDados() {
  iniciarDados();
  return JSON.parse(localStorage.getItem("sistemaClientes"));
}

function salvarDados(dados) {
  localStorage.setItem("sistemaClientes", JSON.stringify(dados));
}

function verificarStatus(vencimento) {
  const hoje = new Date();
  const dataVencimento = new Date(vencimento);

  hoje.setHours(0, 0, 0, 0);
  dataVencimento.setHours(0, 0, 0, 0);

  if (dataVencimento < hoje) {
    return "Vencido";
  }

  if (dataVencimento.getTime() === hoje.getTime()) {
    return "Vence Hoje";
  }

  return "Ativo";
}

function formatarData(data) {
  const d = new Date(data);

  return d.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function carregarRevendedor(revendedor) {
  const dados = pegarDados();
  const clientes = dados[revendedor];

  const lista = document.getElementById("listaClientes");
  lista.innerHTML = "";

  let ativos = 0;
  let vencidos = 0;
  let lucroTotal = 0;

  clientes.forEach((cliente, index) => {
    const status = verificarStatus(cliente.vencimento);
    const lucro = lucroDoMes(cliente);
    
    lucroTotal += lucro;
    
    if (status === "Ativo") ativos++;
    if (status === "Vencido") vencidos++;

    let classeStatus = "";

    if (status === "Ativo") classeStatus = "status-ativo";
    if (status === "Vence Hoje") classeStatus = "status-hoje";
    if (status === "Vencido") classeStatus = "status-vencido";

    lista.innerHTML += `
      <tr>
        <td>${cliente.nome}</td>
        <td>R$${cliente.valor}</td>
        <td>R$${lucro}</td>
        <td>${formatarData(cliente.vencimento)}</td>
        <td class="${classeStatus}">${status}</td>
        <td>
          <button class="btn-renovar" onclick="renovarCliente('${revendedor}', ${index})">Renovar</button>
          <button class="btn-excluir" onclick="excluirCliente('${revendedor}', ${index})">Excluir</button>
        </td>
      </tr>
    `;
  });

  document.getElementById("totalClientes").innerText = clientes.length;
  document.getElementById("clientesAtivos").innerText = ativos;
  document.getElementById("clientesVencidos").innerText = vencidos;
  document.getElementById("lucroTotal").innerText = `R$${lucroTotal}`;
}

function adicionarCliente(revendedor) {
  const nome = document.getElementById("nome").value;
  const valor = parseFloat(document.getElementById("valor").value);
  const vencimento = document.getElementById("vencimento").value;

  if (nome === "" || !valor || vencimento === "") {
    alert("Preencha todos os campos.");
    return;
  }

  const dados = pegarDados();

  dados[revendedor].push({
    nome,
    valor,
    vencimento
  });

  salvarDados(dados);

  document.getElementById("nome").value = "";
  document.getElementById("valor").value = "30";
  document.getElementById("vencimento").value = "";

  carregarRevendedor(revendedor);
}

function renovarCliente(revendedor, index) {
  const dados = pegarDados();

  const dataAtual = new Date(dados[revendedor][index].vencimento);
  dataAtual.setDate(dataAtual.getDate() + 30);

  dados[revendedor][index].vencimento = dataAtual.toISOString().slice(0, 16);
  dados[revendedor][index].ultimoPagamento = new Date().toISOString();

  if (!dados[revendedor][index].pagamentos) {
    dados[revendedor][index].pagamentos = [];
  }

  dados[revendedor][index].pagamentos.push({
    data: new Date().toISOString(),
    valor: dados[revendedor][index].valor,
    lucro: dados[revendedor][index].valor - CUSTO_FIXO
  });

  salvarDados(dados);
  carregarRevendedor(revendedor);
}

function excluirCliente(revendedor, index) {
  const confirmar = confirm("Tem certeza que deseja excluir este cliente?");

  if (!confirmar) return;

  const dados = pegarDados();

  dados[revendedor].splice(index, 1);

  salvarDados(dados);
  carregarRevendedor(revendedor);
}

function pesquisarCliente() {
  const pesquisa = document.getElementById("pesquisa").value.toLowerCase();
  const linhas = document.querySelectorAll("#listaClientes tr");

  linhas.forEach(linha => {
    const nome = linha.children[0].innerText.toLowerCase();

    linha.style.display = nome.includes(pesquisa) ? "" : "none";
  });
}

function carregarDashboardGeral() {
  const dados = pegarDados();

  let totalClientes = 0;
  let clientesAtivos = 0;
  let clientesVencidos = 0;
  let lucroTotal = 0;

  Object.keys(dados).forEach(revendedor => {
    dados[revendedor].forEach(cliente => {
      const status = verificarStatus(cliente.vencimento);

      totalClientes++;
      lucroTotal += cliente.valor - CUSTO_FIXO;

      if (status === "Ativo") clientesAtivos++;
      if (status === "Vencido") clientesVencidos++;
    });
  });

  document.getElementById("totalClientes").innerText = totalClientes;
  document.getElementById("clientesAtivos").innerText = clientesAtivos;
  document.getElementById("clientesVencidos").innerText = clientesVencidos;
  document.getElementById("lucroTotal").innerText = `R$${lucroTotal}`;
}
function lucroDoMes(cliente) {
  const hoje = new Date();
  const mesAtual = hoje.getMonth();
  const anoAtual = hoje.getFullYear();

  if (!cliente.ultimoPagamento) {
    return 0;
  }

  const pagamento = new Date(cliente.ultimoPagamento);

  if (
    pagamento.getMonth() === mesAtual &&
    pagamento.getFullYear() === anoAtual
  ) {
    return cliente.valor - CUSTO_FIXO;
  }

  return 0;
}

function carregarFinanceiro() {
  const dados = pegarDados();

  const meses = {};

  Object.keys(dados).forEach(revendedor => {
    dados[revendedor].forEach(cliente => {
      if (!cliente.pagamentos) return;

      cliente.pagamentos.forEach(pagamento => {
        const data = new Date(pagamento.data);

        const mes = data.toLocaleString("pt-BR", {
          month: "long",
          year: "numeric"
        });

        if (!meses[mes]) {
          meses[mes] = {
            revendedor1: 0,
            revendedor2: 0,
            revendedor3: 0
          };
        }

        meses[mes][revendedor] += pagamento.lucro;
      });
    });
  });

  const tabela = document.getElementById("tabelaFinanceiro");
  tabela.innerHTML = "";

  Object.keys(meses).forEach(mes => {
    const r1 = meses[mes].revendedor1;
    const r2 = meses[mes].revendedor2;
    const r3 = meses[mes].revendedor3;
    const total = r1 + r2 + r3;

    tabela.innerHTML += `
      <tr>
        <td>${mes}</td>
        <td>R$${r1}</td>
        <td>R$${r2}</td>
        <td>R$${r3}</td>
        <td><strong>R$${total}</strong></td>
      </tr>
    `;
  });
}