"use strict";
/* QomSwap community frontend (QL1) — reimplementation.
   Contracts verified live on QL1 (chain 766) on 2026-12-13. */
const CHAIN = {
  id: 766, idHex: "0x2fe", name: "QOM Layer One (QL1)",
  rpcs: ["https://guide-node.tail303bfa.ts.net:10000/qomswap-rpc/", "https://evm-rpc-ql1.foxxone.one"],
  explorer: "https://scan.qom.network",
  native: { name: "QOM", symbol: "QOM", decimals: 18 },
};
const CONTRACTS = {
  factory: "0x475f361993d6facbf32fb82b66be0fb40f3d974c",
  router: "0xc1f90231035A52091eBCb7dddaCa3051a5F44f30",
  masterChef: "0x54fCb8fD3A1D6492E5f99c8db34B1Fba4B852990",
  multicall: "0x905F05Bf383F252Ac1d56Ff6177364970C0032B6",
  airdrop: "0x95c42C58863a682D53333e0FC1fF79041FCa779E",
  locker: "0x1E7Fe378aD7df9ec7534a3443a2eF1e632dB4dd6",
};
const WQOM = "0xa26dfBF98Dd1A32FAe56A3D2B2D60A8a41b0bDF0";
const QSWAP = "0x4AF41F453Ead00d1cc6Aa0b5B454bdeB102AFc8d";
const QUSDT = "0xC276b91c0e8D10260af7b67009d2683bB7776308";
const NATIVE = { address: "NATIVE", symbol: "QOM", name: "QOM", decimals: 18, native: true };
const TOKENS = [
  NATIVE,
  { address: WQOM, symbol: "WQOM", name: "Wrapped QOM", decimals: 18 },
  { address: QSWAP, symbol: "QSWAP", name: "QOM SWAP", decimals: 18 },
  { address: QUSDT, symbol: "qUSDT", name: "Tether USD FROM ETHEREUM", decimals: 6 },
  { address: "0xb0a125E9673DC8e12BbCD0769c1257Cf4A836D54", symbol: "qUSDC", name: "USDC FROM ETHEREUM", decimals: 6 },
  { address: "0x8CB00ee173Ae1c35d66118b7E08a69a0D4da06F2", symbol: "qDAI", name: "DAI FROM ETHEREUM", decimals: 18 },
  { address: "0xC3D374365d184bd0A24645778B29A9dfC20Ead01", symbol: "Q", name: "Q Stablecoin", decimals: 6 },
  { address: "0xd2140E16aDf37194036865E90BbCA1139b739d0D", symbol: "qCAW", name: "CAW FROM ETHEREUM", decimals: 18 },
  { address: "0xbC85F14059d60458b614052b4a84734E463878cc", symbol: "HAWK", name: "HAWK", decimals: 18 },
  { address: "0xf2330020a1fbaf4c0743FfEb188748D19D90F1fF", symbol: "HAWKY", name: "BABY HAWK", decimals: 9 },
  { address: "0x2860Ec7C34b29F3D2B43788c9a5F0De051f799BB", symbol: "FATHER", name: "Robert A. Heinlein (Father)", decimals: 18 },
  { address: "0x4667fc0a4B996E0f997313a49DE48036B584EF22", symbol: "BABY", name: "A Fund Baby (BABY)", decimals: 18 },
  { address: "0x63e2487E6d0fCA552774966A1AB413A0F8aba5F2", symbol: "FUND", name: "Teh Fund (FUND)", decimals: 18 },
  { address: "0xFaE3Bf38A6f8A2308ec12abbB337839b2d54B1ac", symbol: "QOMAGA", name: "QOMAGA", decimals: 18 },
  { address: "0x93BA818518587273bB6E8CEfA4B46674072f24a7", symbol: "QAWK", name: "QARTEL", decimals: 18 },
  { address: "0x0032b31FD08765fFbb4E327f93d80d741c0e03A4", symbol: "PQOM", name: "PREDATOR", decimals: 18 },
  { address: "0x80684D6EDf43f7d01d2C65eeD4988f4F18443C01", symbol: "QOPE", name: "QOM PEPE", decimals: 18 },
  { address: "0xef0f9dc088c731dac25011ce803147e006f406b2", symbol: "QOMNOM", name: "Bird Eat Bird", decimals: 18 },
  { address: "0x5085dA17e5e9b1bF0C898803668c6Faf9B0F26Ef", symbol: "SINU", name: "Sora Inu (SINU)", decimals: 18 },
  { address: "0x6be862b76d970C170d6354Af99D8Cd8277a9Bb24", symbol: "QMT", name: "QOM NEST", decimals: 18 },
  { address: "0x7e2Db403EDb506f62B8F0B304Fc69E171F2A86bc", symbol: "DOX", name: "PARADOX", decimals: 18 },
  { address: "0xAC0d6D4DC3f34B489A5bC580D83884aF2A33ebad", symbol: "qDOGS", name: "DOGS", decimals: 18 },
  { address: "0xEa1Af27f266a8DBe0Cf647B609dF8C595a8be19B", symbol: "VLT", name: "VULTURES (VLT)", decimals: 18 },
  { address: "0xF2594854BbC8Ba8a716D3e794fca98d3c4C19b0a", symbol: "ERUTA", name: "A Graceful Omen (ERUTA)", decimals: 18 },
  { address: "0xb3548d6496C65C8737D5e23076fe83f2f6c050B6", symbol: "QRIA", name: "QRIA", decimals: 18 },
  { address: "0xA20b3B97df3a02f9185175760300a06B4e0A2C05", symbol: "SCORE", name: "StakedCore", decimals: 18 },
];
const ERC20_ABI = [
  "function balanceOf(address) view returns (uint256)",
  "function allowance(address,address) view returns (uint256)",
  "function approve(address,uint256) returns (bool)",
  "function decimals() view returns (uint8)",
  "function symbol() view returns (string)",
  "function name() view returns (string)",
  "function totalSupply() view returns (uint256)",
];
const PAIR_ABI = ERC20_ABI.concat([
  "function token0() view returns (address)",
  "function token1() view returns (address)",
  "function getReserves() view returns (uint112,uint112,uint32)",
]);
const FACTORY_ABI = [
  "function getPair(address,address) view returns (address)",
  "function allPairs(uint256) view returns (address)",
  "function allPairsLength() view returns (uint256)",
];
const ROUTER_ABI = [
  "function getAmountsOut(uint256,address[]) view returns (uint256[])",
  "function getAmountsIn(uint256,address[]) view returns (uint256[])",
  "function quote(uint256,uint256,uint256) pure returns (uint256)",
  "function swapExactETHForTokensSupportingFeeOnTransferTokens(uint256,address[],address,uint256) payable",
  "function swapExactTokensForETHSupportingFeeOnTransferTokens(uint256,uint256,address[],address,uint256)",
  "function swapExactTokensForTokensSupportingFeeOnTransferTokens(uint256,uint256,address[],address,uint256)",
  "function swapETHForExactTokens(uint256,address[],address,uint256) payable",
  "function swapTokensForExactETH(uint256,uint256,address[],address,uint256)",
  "function swapTokensForExactTokens(uint256,uint256,address[],address,uint256)",
  "function addLiquidity(address,address,uint256,uint256,uint256,uint256,address,uint256) returns (uint256,uint256,uint256)",
  "function addLiquidityETH(address,uint256,uint256,uint256,address,uint256) payable returns (uint256,uint256,uint256)",
  "function removeLiquidity(address,address,uint256,uint256,uint256,address,uint256) returns (uint256,uint256)",
  "function removeLiquidityETH(address,uint256,uint256,uint256,address,uint256) returns (uint256,uint256)",
  "function removeLiquidityETHSupportingFeeOnTransferTokens(address,uint256,uint256,uint256,address,uint256) returns (uint256)",
];
const CHEF_ABI = [
  "function poolLength() view returns (uint256)",
  "function poolInfo(uint256) view returns (address,uint256,uint256,uint256,uint256,uint256,uint256)",
  "function totalAllocPoint() view returns (uint256)",
  "function qswapPerBlock() view returns (uint256)",
  "function pendingqswap(uint256,address) view returns (uint256)",
  "function userInfo(uint256,address) view returns (uint256,uint256,uint256,uint256)",
  "function canHarvest(uint256,address) view returns (bool)",
  "function deposit(uint256,uint256)",
  "function withdraw(uint256,uint256)",
  "function emergencyWithdraw(uint256)",
];
const LOCKER_ABI = [
  "function lockFee() view returns (uint256)",
  "function depositsCount() view returns (uint256)",
  "function lockedToken(uint256) view returns (address,address,uint256,uint256,bool)",
  "function getDepositsByWithdrawer(address) view returns (uint256[])",
  "function getDepositsByTokenAddress(address) view returns (uint256[])",
  "function getTokenTotalLockedBalance(address) view returns (uint256)",
  "function lockTokens(address,address,uint256,uint256) payable returns (uint256)",
  "function withdrawTokens(uint256)",
];
const AIRDROP_ABI = [
  "function eligible(address) view returns (uint256)",
  "function hasClaimed(address) view returns (bool)",
  "function claimTokens()",
  "function token() view returns (address)",
];


/* ---------- i18n (EN / JA / ZH / KO / ES) ---------- */
const I18N = {
  en: { trade:"Trade", earn:"Earn", more:"More", swap:"Swap", liquidity:"Liquidity", farms:"Farms", pools:"Pools",
    info:"Info", airdrop:"Airdrop", bridge:"Bridge", locks:"Locker", launchpad:"Launchpad", createToken:"Create Token",
    auctions:"Auctions", connect:"Connect Wallet", home:"Home", balance:"Balance", max:"MAX",
    enterAmount:"Enter an amount", enterAmounts:"Enter amounts", switchNetwork:"Switch to QL1",
    price:"Price", minReceived:"Minimum received", maxSold:"Maximum sold", slippage:"Slippage tolerance",
    priceImpact:"Price impact", route:"Route", settings:"Settings", selectToken:"Select a token",
    searchToken:"Search name or paste address", yourLiquidity:"Your Liquidity", addLiquidity:"Add Liquidity",
    removeLiquidity:"Remove Liquidity", importPool:"Import Pool", supply:"Supply", remove:"Remove", add:"Add",
    stake:"Stake", unstake:"Unstake", harvest:"Harvest", earned:"Earned", apr:"APR", tvl:"Liquidity",
    stakedTvl:"Staked TVL", depositFee:"Deposit fee", getLp:"Get LP", walletLp:"Wallet LP",
    farmsSub:"Stake LP tokens to earn QSWAP", poolsSub:"Stake tokens to earn",
    lockerSub:"Lock LP and tokens until a set date", allLocks:"All locks", myLocks:"My locks", createLock:"Create lock",
    withdraw:"Withdraw", lock:"Lock", unlockDate:"Unlock date", lockFee:"Lock fee", withdrawer:"Withdrawer",
    amount:"Amount", token:"Token", status:"Status", locked:"Locked", unlocked:"Unlocked", withdrawn:"Withdrawn",
    heroTitle1:"Trade, earn and win", heroTitle2:"crypto on QL1",
    heroSub:"QomSwap is a decentralized exchange on QOM Layer One. Swap tokens, provide liquidity and farm QSWAP.",
    tradeNow:"Trade Now", earnNow:"Earn Now", checkEligibility:"Check eligibility", claim:"Claim",
    loading:"Loading…", noLocks:"No locks found.", connectToSee:"Connect wallet to view your liquidity.",
    noLiquidity:"No liquidity found.", importOther:"Import other pools", back:"Back",
    deadline:"Transaction deadline", save:"Save", confirm:"Confirm", youReceive:"You receive (est.)",
    poolPrice:"Pool price", searchLock:"Search by token or withdrawer address" },
  ja: { trade:"取引", earn:"稼ぐ", more:"その他", swap:"スワップ", liquidity:"流動性", farms:"ファーム", pools:"プール",
    info:"情報", airdrop:"エアドロップ", bridge:"ブリッジ", locks:"ロッカー", launchpad:"ローンチパッド", createToken:"トークン作成",
    auctions:"オークション", connect:"ウォレット接続", home:"ホーム", balance:"残高", max:"最大",
    enterAmount:"金額を入力", enterAmounts:"金額を入力", switchNetwork:"QL1に切り替え",
    price:"価格", minReceived:"最小受取額", maxSold:"最大売却額", slippage:"スリッページ許容度",
    priceImpact:"価格影響", route:"経路", settings:"設定", selectToken:"トークンを選択",
    searchToken:"名前で検索、またはアドレスを貼り付け", yourLiquidity:"あなたの流動性", addLiquidity:"流動性を追加",
    removeLiquidity:"流動性を外す", importPool:"プールを取り込む", supply:"供給する", remove:"外す", add:"追加",
    stake:"預ける", unstake:"引き出す", harvest:"収穫", earned:"獲得済み", apr:"年利", tvl:"流動性",
    stakedTvl:"預かり総額", depositFee:"預入手数料", getLp:"LPを入手", walletLp:"ウォレットのLP",
    farmsSub:"LPトークンを預けてQSWAPを稼ぐ", poolsSub:"トークンを預けて稼ぐ",
    lockerSub:"LPやトークンを指定日までロック", allLocks:"全ロック", myLocks:"自分のロック", createLock:"ロック作成",
    withdraw:"引き出し", lock:"ロックする", unlockDate:"解除日", lockFee:"ロック手数料", withdrawer:"受取人",
    amount:"金額", token:"トークン", status:"状態", locked:"ロック中", unlocked:"解除済み", withdrawn:"引き出し済み",
    heroTitle1:"取引して、稼いで、勝つ", heroTitle2:"QL1の暗号資産",
    heroSub:"QomSwapはQOM Layer One上の分散型取引所です。スワップ、流動性供給、QSWAPファームができます。",
    tradeNow:"今すぐ取引", earnNow:"今すぐ稼ぐ", checkEligibility:"資格を確認", claim:"受け取る",
    loading:"読み込み中…", noLocks:"ロックが見つかりません。", connectToSee:"ウォレットを接続すると流動性が見えます。",
    noLiquidity:"流動性が見つかりません。", importOther:"他のプールを取り込む", back:"戻る",
    deadline:"取引の期限", save:"保存", confirm:"確認", youReceive:"受取見込み",
    poolPrice:"プール価格", searchLock:"トークンまたは受取人アドレスで検索" },
  zh: { trade:"交易", earn:"赚取", more:"更多", swap:"兑换", liquidity:"流动性", farms:"农场", pools:"矿池",
    info:"信息", airdrop:"空投", bridge:"跨链桥", locks:"锁仓", launchpad:"Launchpad", createToken:"创建代币",
    auctions:"拍卖", connect:"连接钱包", home:"首页", balance:"余额", max:"最大",
    enterAmount:"输入金额", enterAmounts:"输入金额", switchNetwork:"切换到 QL1",
    price:"价格", minReceived:"最少收到", maxSold:"最多卖出", slippage:"滑点容忍度",
    priceImpact:"价格影响", route:"路径", settings:"设置", selectToken:"选择代币",
    searchToken:"搜索名称或粘贴地址", yourLiquidity:"你的流动性", addLiquidity:"添加流动性",
    removeLiquidity:"移除流动性", importPool:"导入矿池", supply:"供应", remove:"移除", add:"添加",
    stake:"质押", unstake:"解除质押", harvest:"收获", earned:"已赚取", apr:"年化收益", tvl:"流动性",
    stakedTvl:"质押总额", depositFee:"存入费", getLp:"获取 LP", walletLp:"钱包 LP",
    farmsSub:"质押 LP 代币赚取 QSWAP", poolsSub:"质押代币赚取收益",
    lockerSub:"将 LP 和代币锁定到指定日期", allLocks:"全部锁定", myLocks:"我的锁定", createLock:"创建锁定",
    withdraw:"提取", lock:"锁定", unlockDate:"解锁日期", lockFee:"锁定费", withdrawer:"提取人",
    amount:"金额", token:"代币", status:"状态", locked:"已锁定", unlocked:"已解锁", withdrawn:"已提取",
    heroTitle1:"交易、赚取、获胜", heroTitle2:"QL1 上的加密资产",
    heroSub:"QomSwap 是 QOM Layer One 上的去中心化交易所。可以兑换代币、提供流动性、挖矿 QSWAP。",
    tradeNow:"立即交易", earnNow:"立即赚取", checkEligibility:"查看资格", claim:"领取",
    loading:"加载中…", noLocks:"未找到锁定。", connectToSee:"连接钱包查看你的流动性。",
    noLiquidity:"未找到流动性。", importOther:"导入其他矿池", back:"返回",
    deadline:"交易截止时间", save:"保存", confirm:"确认", youReceive:"预计收到",
    poolPrice:"矿池价格", searchLock:"按代币或提取人地址搜索" },
  ko: { trade:"거래", earn:"수익", more:"더보기", swap:"스왑", liquidity:"유동성", farms:"팜", pools:"풀",
    info:"정보", airdrop:"에어드롭", bridge:"브리지", locks:"락커", launchpad:"런치패드", createToken:"토큰 생성",
    auctions:"경매", connect:"지갑 연결", home:"홈", balance:"잔액", max:"최대",
    enterAmount:"금액 입력", enterAmounts:"금액 입력", switchNetwork:"QL1로 전환",
    price:"가격", minReceived:"최소 수령액", maxSold:"최대 매도액", slippage:"슬리피지 허용 범위",
    priceImpact:"가격 영향", route:"경로", settings:"설정", selectToken:"토큰 선택",
    searchToken:"이름 검색 또는 주소 붙여넣기", yourLiquidity:"내 유동성", addLiquidity:"유동성 추가",
    removeLiquidity:"유동성 제거", importPool:"풀 가져오기", supply:"공급", remove:"제거", add:"추가",
    stake:"예치", unstake:"출금", harvest:"수확", earned:"획득", apr:"연이율", tvl:"유동성",
    stakedTvl:"예치 총액", depositFee:"입금 수수료", getLp:"LP 받기", walletLp:"지갑 LP",
    farmsSub:"LP 토큰을 예치하고 QSWAP 받기", poolsSub:"토큰을 예치하고 수익 받기",
    lockerSub:"LP와 토큰을 지정일까지 잠금", allLocks:"전체 잠금", myLocks:"내 잠금", createLock:"잠금 만들기",
    withdraw:"출금", lock:"잠금", unlockDate:"해제일", lockFee:"잠금 수수료", withdrawer:"수령인",
    amount:"금액", token:"토큰", status:"상태", locked:"잠김", unlocked:"해제됨", withdrawn:"출금 완료",
    heroTitle1:"거래하고, 벌고, 이기세요", heroTitle2:"QL1의 암호자산",
    heroSub:"QomSwap은 QOM Layer One의 탈중앙화 거래소입니다. 스왑, 유동성 공급, QSWAP 팜을 이용할 수 있습니다.",
    tradeNow:"지금 거래", earnNow:"지금 수익", checkEligibility:"자격 확인", claim:"받기",
    loading:"불러오는 중…", noLocks:"잠금이 없습니다.", connectToSee:"지갑을 연결하면 유동성을 볼 수 있습니다.",
    noLiquidity:"유동성이 없습니다.", importOther:"다른 풀 가져오기", back:"뒤로",
    deadline:"거래 기한", save:"저장", confirm:"확인", youReceive:"수령 예상",
    poolPrice:"풀 가격", searchLock:"토큰 또는 수령인 주소로 검색" },
  es: { trade:"Operar", earn:"Ganar", more:"Más", swap:"Intercambiar", liquidity:"Liquidez", farms:"Granjas", pools:"Pools",
    info:"Info", airdrop:"Airdrop", bridge:"Puente", locks:"Bloqueo", launchpad:"Launchpad", createToken:"Crear token",
    auctions:"Subastas", connect:"Conectar billetera", home:"Inicio", balance:"Saldo", max:"MÁX",
    enterAmount:"Ingresa un monto", enterAmounts:"Ingresa montos", switchNetwork:"Cambiar a QL1",
    price:"Precio", minReceived:"Mínimo recibido", maxSold:"Máximo vendido", slippage:"Tolerancia al deslizamiento",
    priceImpact:"Impacto en el precio", route:"Ruta", settings:"Ajustes", selectToken:"Selecciona un token",
    searchToken:"Busca por nombre o pega la dirección", yourLiquidity:"Tu liquidez", addLiquidity:"Añadir liquidez",
    removeLiquidity:"Retirar liquidez", importPool:"Importar pool", supply:"Proveer", remove:"Retirar", add:"Añadir",
    stake:"Depositar", unstake:"Retirar", harvest:"Cosechar", earned:"Ganado", apr:"APR", tvl:"Liquidez",
    stakedTvl:"TVL depositado", depositFee:"Comisión de depósito", getLp:"Obtener LP", walletLp:"LP en billetera",
    farmsSub:"Deposita tokens LP para ganar QSWAP", poolsSub:"Deposita tokens para ganar",
    lockerSub:"Bloquea LP y tokens hasta una fecha", allLocks:"Todos los bloqueos", myLocks:"Mis bloqueos", createLock:"Crear bloqueo",
    withdraw:"Retirar", lock:"Bloquear", unlockDate:"Fecha de desbloqueo", lockFee:"Comisión de bloqueo", withdrawer:"Beneficiario",
    amount:"Monto", token:"Token", status:"Estado", locked:"Bloqueado", unlocked:"Desbloqueado", withdrawn:"Retirado",
    heroTitle1:"Opera, gana y vence", heroTitle2:"cripto en QL1",
    heroSub:"QomSwap es un exchange descentralizado en QOM Layer One. Intercambia tokens, aporta liquidez y farmea QSWAP.",
    tradeNow:"Operar ahora", earnNow:"Ganar ahora", checkEligibility:"Verificar elegibilidad", claim:"Reclamar",
    loading:"Cargando…", noLocks:"No se encontraron bloqueos.", connectToSee:"Conecta tu billetera para ver tu liquidez.",
    noLiquidity:"No se encontró liquidez.", importOther:"Importar otros pools", back:"Atrás",
    deadline:"Plazo de la transacción", save:"Guardar", confirm:"Confirmar", youReceive:"Recibes (est.)",
    poolPrice:"Precio del pool", searchLock:"Buscar por token o beneficiario" },
};

/* additional strings */
Object.assign(I18N.en, {
  qomPrice:"QOM price", qswapPrice:"QSWAP price", tradingPairs:"Trading pairs", farmStakedTvl:"Farm staked TVL",
  swapCard:"Trade any QL1 token with 0.3% fees paid to liquidity providers.",
  farmsCard:"Stake LP tokens and earn QSWAP rewards.", checkFarms:"Check out our farms",
  airdropCard:"Check your eligibility and claim your airdrop.", infoCard:"Pools, tokens and prices straight from the chain.",
  explore:"Explore", lpStaked:"LP Staked", qswapSupply:"QSWAP supply", marketCap:"Market cap",
  noPoolsTitle:"No staking pools are configured",
  noPoolsBody:"The original QomSwap pools page has an empty pool configuration for QL1, so there are no single-token staking pools to join.",
  goFarms:"Go to Farms", goSwap:"Go to Swap",
  infoSub:"Pools and tokens on QomSwap (QL1)", pool:"Pool", reserve:"Reserve", totalSupply:"Total supply",
  priceNote:"Prices are routed through WQOM/qUSDT pools and can be stale or thin. Market cap uses total supply.",
  bridgeBody:"The original bridge page is configured for other chains and has no QL1 bridge contract wired in, which is why it errors on QL1.",
  bridgeBody2:"To move assets between QL1 and other chains, use the bridge operated by your chain or wallet provider, and verify contract addresses independently.",
  launchpadBody:"No QL1 launchpad contract was found in the original frontend. This page stays disabled instead of imitating a sale flow that cannot settle.",
  createTokenBody:"The original create-token flow deploys through a factory that is not configured for QL1 in the frontend, so it errors on QL1.",
  auctionsBody:"The original auctions page targets farm auctions on other chains and has no QL1 auction contract configured.",
  auctionsBody2:"There is nothing to bid on here. Farms on QL1 are listed under",
  lockerNote:"Tokens are held by the locker contract until the unlock date. Only the withdrawer can claim them after that.",
  connectLocks:"Connect wallet to see your locks.", noMyLocks:"No locks for this wallet.",
  createPool:"Create pool", noPool:"No pool found for this pair.",
  selectTwo:"Select two tokens to find an existing pool",
  addNote:"Receive LP tokens and earn 0.3% trading fees", removeNote:"Remove liquidity to receive tokens back",
  swapNote:"Taxed tokens (e.g. HAWKY) may need higher slippage. Approvals are for the exact amount only.",
  highImpact:"Very high price impact. You may receive much less than the market price.",
  notEligible:"You are not eligible for this airdrop.", eligible:"You are eligible",
  checkStatus:"Check your eligibility status", viewTx:"View tx", explorer:"Explorer",
  harvestWait:"Harvest interval not reached yet.", tokenNotListed:"Token not in list.",
  loadingLocks:"Loading locks from chain…", loadingFarms:"Loading farms from chain…",
  loadingPools:"Loading pools…", loadingTokens:"Loading tokens…", searching:"Searching…",
  invalidAddress:"Enter a valid address.", invalidAmount:"Enter a valid amount.",
  futureDate:"Unlock date must be in the future.", invalidWithdrawer:"Withdrawer is not a valid address.",
  tradeInstant:"Trade tokens in an instant", noTokens:"No tokens found.", posValue:"Position value", inWallet:"In wallet", stakedInFarm:"Staked in farm", pooled:"Pooled", share:"Share", netDeposited:"Net deposited (est.)", gainEst:"Change vs deposited (est., incl. fees & price moves)", feeNote:"Fees are not paid separately: they grow the pooled amounts. The estimate compares current pooled amounts with net deposits from explorer history.", loadingPositions:"Loading positions…", couldNotLoad:"Could not load positions: ", footerNote:"Community-built frontend for QomSwap on QL1. Not official. Always verify contract addresses before signing.",
});
Object.assign(I18N.ja, {
  qomPrice:"QOM価格", qswapPrice:"QSWAP価格", tradingPairs:"取引ペア数", farmStakedTvl:"ファーム預かり総額",
  swapCard:"QL1のトークンを取引できます。手数料0.3%は流動性提供者へ。",
  farmsCard:"LPトークンを預けてQSWAP報酬を稼ぐ。", checkFarms:"ファームを見る",
  airdropCard:"資格を確認してエアドロップを受け取る。", infoCard:"プール、トークン、価格をチェーンから直接表示。",
  explore:"見る", lpStaked:"LP預かり", qswapSupply:"QSWAP発行量", marketCap:"時価総額",
  noPoolsTitle:"ステーキングプールは設定されていません",
  noPoolsBody:"本家QomSwapのプールページはQL1用の設定が空のため、参加できる単一トークンのステーキングプールはありません。",
  goFarms:"ファームへ", goSwap:"スワップへ",
  infoSub:"QomSwap（QL1）のプールとトークン", pool:"プール", reserve:"準備金", totalSupply:"総発行量",
  priceNote:"価格はWQOM/qUSDTプール経由のため、古い場合や薄い場合があります。時価総額は総発行量で計算。",
  bridgeBody:"本家のブリッジページは他チェーン用の設定で、QL1のブリッジコントラクトが接続されていないため、QL1ではエラーになります。",
  bridgeBody2:"QL1と他チェーンの間の移動は、チェーンやウォレット提供者のブリッジを使い、コントラクトアドレスを自分で確認してください。",
  launchpadBody:"本家フロントエンドにQL1のローンチパッドコントラクトは見つかりませんでした。決済できない販売フローを真似せず、無効のままにしています。",
  createTokenBody:"本家のトークン作成はQL1用に設定されていないファクトリー経由のため、QL1ではエラーになります。",
  auctionsBody:"本家のオークションページは他チェーンのファームオークション用で、QL1のオークションコントラクトは設定されていません。",
  auctionsBody2:"ここで入札できるものはありません。QL1のファームはこちらです",
  lockerNote:"トークンは解除日までロッカーコントラクトに保管されます。その後は受取人だけが受け取れます。",
  connectLocks:"ウォレットを接続すると自分のロックが見えます。", noMyLocks:"このウォレットのロックはありません。",
  createPool:"プールを作成", noPool:"このペアのプールは見つかりません。",
  selectTwo:"2つのトークンを選んで既存プールを探す",
  addNote:"LPトークンを受け取り、取引手数料0.3%を稼ぐ", removeNote:"流動性を外してトークンを受け取る",
  swapNote:"税トークン（HAWKYなど）は高いスリッページが必要な場合があります。承認は必要額だけです。",
  highImpact:"価格影響が非常に大きいです。市場価格よりかなり少なく受け取る可能性があります。",
  notEligible:"このエアドロップの資格はありません。", eligible:"資格があります",
  checkStatus:"資格の状態を確認", viewTx:"取引を見る", explorer:"エクスプローラー",
  harvestWait:"収穫間隔にまだ達していません。", tokenNotListed:"リストにないトークンです。",
  loadingLocks:"チェーンからロックを読み込み中…", loadingFarms:"チェーンからファームを読み込み中…",
  loadingPools:"プールを読み込み中…", loadingTokens:"トークンを読み込み中…", searching:"検索中…",
  invalidAddress:"有効なアドレスを入力してください。", invalidAmount:"有効な金額を入力してください。",
  futureDate:"解除日は未来の日付にしてください。", invalidWithdrawer:"受取人のアドレスが有効ではありません。",
  tradeInstant:"トークンをすぐに取引", noTokens:"トークンが見つかりません。", posValue:"ポジション現在価値", inWallet:"ウォレット保有", stakedInFarm:"ファーム預け分", pooled:"プール内", share:"シェア", netDeposited:"純入金額（推定）", gainEst:"入金との差分（推定、手数料と価格変動を含む）", feeNote:"手数料は別払いではなく、プール内の量が増える形で反映されます。推定は現在のプール内量と、エクスプローラ履歴からの純入金額の比較です。", loadingPositions:"ポジション読み込み中…", couldNotLoad:"ポジションを読み込めませんでした: ", footerNote:"QL1上のQomSwap向け、コミュニティによる開発のフロントエンドです。公式ではありません。署名前にコントラクトアドレスを必ず確認してください。",
});
Object.assign(I18N.zh, {
  qomPrice:"QOM 价格", qswapPrice:"QSWAP 价格", tradingPairs:"交易对", farmStakedTvl:"农场质押总额",
  swapCard:"交易任何 QL1 代币，0.3% 手续费归流动性提供者。",
  farmsCard:"质押 LP 代币赚取 QSWAP 奖励。", checkFarms:"查看农场",
  airdropCard:"查看资格并领取空投。", infoCard:"直接从链上获取矿池、代币和价格。",
  explore:"探索", lpStaked:"已质押 LP", qswapSupply:"QSWAP 供应量", marketCap:"市值",
  noPoolsTitle:"未配置质押矿池",
  noPoolsBody:"原版 QomSwap 矿池页面对 QL1 的配置为空，因此没有可参与的单币质押矿池。",
  goFarms:"前往农场", goSwap:"前往兑换",
  infoSub:"QomSwap (QL1) 的矿池和代币", pool:"矿池", reserve:"储备", totalSupply:"总供应量",
  priceNote:"价格经 WQOM/qUSDT 矿池路由，可能滞后或流动性薄。市值按总供应量计算。",
  bridgeBody:"原版跨链桥页面为其他链配置，未连接 QL1 跨链桥合约，因此在 QL1 上会报错。",
  bridgeBody2:"在 QL1 与其他链之间转移资产时，请使用你的链或钱包提供方的跨链桥，并自行核实合约地址。",
  launchpadBody:"原版前端中未找到 QL1 Launchpad 合约。此页面保持禁用，不模仿无法结算的销售流程。",
  createTokenBody:"原版创建代币流程通过未为 QL1 配置的工厂部署，因此在 QL1 上会报错。",
  auctionsBody:"原版拍卖页面面向其他链的农场拍卖，未配置 QL1 拍卖合约。",
  auctionsBody2:"这里没有可竞拍的物品。QL1 农场见",
  lockerNote:"代币由锁仓合约保管至解锁日期，之后只有提取人可以领取。",
  connectLocks:"连接钱包查看你的锁定。", noMyLocks:"此钱包没有锁定。",
  createPool:"创建矿池", noPool:"未找到此交易对的矿池。",
  selectTwo:"选择两个代币查找现有矿池",
  addNote:"获得 LP 代币并赚取 0.3% 交易费", removeNote:"移除流动性取回代币",
  swapNote:"征税代币（如 HAWKY）可能需要更高滑点。授权仅限确切金额。",
  highImpact:"价格影响非常大，你收到的可能远低于市场价。",
  notEligible:"你没有此空投资格。", eligible:"你有资格",
  checkStatus:"查看你的资格状态", viewTx:"查看交易", explorer:"浏览器",
  harvestWait:"尚未达到收获间隔。", tokenNotListed:"代币不在列表中。",
  loadingLocks:"正在从链上加载锁定…", loadingFarms:"正在从链上加载农场…",
  loadingPools:"正在加载矿池…", loadingTokens:"正在加载代币…", searching:"搜索中…",
  invalidAddress:"请输入有效地址。", invalidAmount:"请输入有效金额。",
  futureDate:"解锁日期必须是未来时间。", invalidWithdrawer:"提取人地址无效。",
  tradeInstant:"即时交易代币", noTokens:"未找到代币。", posValue:"仓位当前价值", inWallet:"钱包持有", stakedInFarm:"农场质押", pooled:"池内", share:"份额", netDeposited:"净存入（估算）", gainEst:"与存入的差额（估算，含手续费与价格变动）", feeNote:"手续费不单独支付，而是使池内数量增长。估算将当前池内数量与浏览器历史中的净存入比较。", loadingPositions:"正在加载仓位…", couldNotLoad:"无法加载仓位: ", footerNote:"QL1 上 QomSwap 的社区开发前端。非官方。签名前请务必核实合约地址。",
});
Object.assign(I18N.ko, {
  qomPrice:"QOM 가격", qswapPrice:"QSWAP 가격", tradingPairs:"거래 쌍", farmStakedTvl:"팜 예치 총액",
  swapCard:"QL1 토큰을 거래하세요. 수수료 0.3%는 유동성 공급자에게 갑니다.",
  farmsCard:"LP 토큰을 예치하고 QSWAP 보상을 받으세요.", checkFarms:"팜 보기",
  airdropCard:"자격을 확인하고 에어드롭을 받으세요.", infoCard:"풀, 토큰, 가격을 체인에서 직접 표시합니다.",
  explore:"보기", lpStaked:"LP 예치", qswapSupply:"QSWAP 발행량", marketCap:"시가총액",
  noPoolsTitle:"스테이킹 풀이 설정되지 않았습니다",
  noPoolsBody:"원본 QomSwap 풀 페이지는 QL1 설정이 비어 있어 참여할 수 있는 단일 토큰 스테이킹 풀이 없습니다.",
  goFarms:"팜으로", goSwap:"스왑으로",
  infoSub:"QomSwap(QL1)의 풀과 토큰", pool:"풀", reserve:"준비금", totalSupply:"총 발행량",
  priceNote:"가격은 WQOM/qUSDT 풀을 거치므로 오래됐거나 얇을 수 있습니다. 시가총액은 총 발행량 기준입니다.",
  bridgeBody:"원본 브리지 페이지는 다른 체인용으로 설정되어 QL1 브리지 컨트랙트가 연결되지 않아 QL1에서 오류가 납니다.",
  bridgeBody2:"QL1과 다른 체인 간 이동은 체인이나 지갑 제공자의 브리지를 사용하고 컨트랙트 주소를 직접 확인하세요.",
  launchpadBody:"원본 프론트엔드에서 QL1 런치패드 컨트랙트를 찾지 못했습니다. 결제할 수 없는 판매 흐름을 흉내 내지 않고 비활성화 상태로 둡니다.",
  createTokenBody:"원본 토큰 생성은 QL1용으로 설정되지 않은 팩토리를 거치므로 QL1에서 오류가 납니다.",
  auctionsBody:"원본 경매 페이지는 다른 체인의 팜 경매용이며 QL1 경매 컨트랙트가 설정되지 않았습니다.",
  auctionsBody2:"여기서 입찰할 것은 없습니다. QL1 팜은 이곳에 있습니다",
  lockerNote:"토큰은 해제일까지 락커 컨트랙트에 보관되며, 이후에는 수령인만 받을 수 있습니다.",
  connectLocks:"지갑을 연결하면 내 잠금을 볼 수 있습니다.", noMyLocks:"이 지갑의 잠금이 없습니다.",
  createPool:"풀 만들기", noPool:"이 쌍의 풀을 찾지 못했습니다.",
  selectTwo:"토큰 두 개를 선택해 기존 풀 찾기",
  addNote:"LP 토큰을 받고 거래 수수료 0.3% 벌기", removeNote:"유동성을 제거해 토큰 받기",
  swapNote:"세금 토큰(HAWKY 등)은 높은 슬리피지가 필요할 수 있습니다. 승인은 정확한 금액만 합니다.",
  highImpact:"가격 영향이 매우 큽니다. 시장 가격보다 훨씬 적게 받을 수 있습니다.",
  notEligible:"이 에어드롭 자격이 없습니다.", eligible:"자격이 있습니다",
  checkStatus:"자격 상태 확인", viewTx:"거래 보기", explorer:"익스플로러",
  harvestWait:"수확 간격에 아직 도달하지 않았습니다.", tokenNotListed:"목록에 없는 토큰입니다.",
  loadingLocks:"체인에서 잠금 불러오는 중…", loadingFarms:"체인에서 팜 불러오는 중…",
  loadingPools:"풀 불러오는 중…", loadingTokens:"토큰 불러오는 중…", searching:"검색 중…",
  invalidAddress:"유효한 주소를 입력하세요.", invalidAmount:"유효한 금액을 입력하세요.",
  futureDate:"해제일은 미래여야 합니다.", invalidWithdrawer:"수령인 주소가 유효하지 않습니다.",
  tradeInstant:"토큰을 즉시 거래", noTokens:"토큰이 없습니다.", posValue:"포지션 현재 가치", inWallet:"지갑 보유", stakedInFarm:"팜 예치분", pooled:"풀 내", share:"지분", netDeposited:"순입금액 (추정)", gainEst:"입금과의 차이 (추정, 수수료와 가격 변동 포함)", feeNote:"수수료는 별도 지급이 아니라 풀 내 수량이 늘어나는 형태로 반영됩니다. 추정은 현재 풀 내 수량과 탐색기 기록의 순입금액을 비교한 것입니다.", loadingPositions:"포지션 불러오는 중…", couldNotLoad:"포지션을 불러올 수 없습니다: ", footerNote:"QL1 QomSwap용 커뮤니티 개발 프론트엔드입니다. 공식이 아닙니다. 서명 전에 컨트랙트 주소를 꼭 확인하세요.",
});
Object.assign(I18N.es, {
  qomPrice:"Precio QOM", qswapPrice:"Precio QSWAP", tradingPairs:"Pares de trading", farmStakedTvl:"TVL en granjas",
  swapCard:"Opera cualquier token QL1 con 0.3% de comisión para proveedores de liquidez.",
  farmsCard:"Deposita tokens LP y gana recompensas QSWAP.", checkFarms:"Ver granjas",
  airdropCard:"Verifica tu elegibilidad y reclama tu airdrop.", infoCard:"Pools, tokens y precios directos de la cadena.",
  explore:"Explorar", lpStaked:"LP depositado", qswapSupply:"Suministro QSWAP", marketCap:"Capitalización",
  noPoolsTitle:"No hay pools de staking configurados",
  noPoolsBody:"La página de pools original tiene la configuración vacía para QL1, así que no hay pools de un solo token.",
  goFarms:"Ir a Granjas", goSwap:"Ir a Intercambiar",
  infoSub:"Pools y tokens en QomSwap (QL1)", pool:"Pool", reserve:"Reserva", totalSupply:"Suministro total",
  priceNote:"Los precios pasan por pools WQOM/qUSDT y pueden estar desactualizados o ser ilíquidos. La capitalización usa el suministro total.",
  bridgeBody:"La página de puente original está configurada para otras cadenas y no tiene contrato QL1 conectado, por eso falla en QL1.",
  bridgeBody2:"Para mover activos entre QL1 y otras cadenas, usa el puente de tu cadena o billetera y verifica las direcciones por tu cuenta.",
  launchpadBody:"No se encontró contrato launchpad QL1 en el frontend original. Esta página queda deshabilitada en vez de imitar una venta que no puede liquidar.",
  createTokenBody:"La creación de tokens original usa una fábrica no configurada para QL1, por eso falla en QL1.",
  auctionsBody:"La página de subastas original es para otras cadenas y no tiene contrato QL1 configurado.",
  auctionsBody2:"No hay nada que subastar aquí. Las granjas QL1 están en",
  lockerNote:"Los tokens quedan en el contrato de bloqueo hasta la fecha; después solo el beneficiario puede reclamarlos.",
  connectLocks:"Conecta tu billetera para ver tus bloqueos.", noMyLocks:"Sin bloqueos para esta billetera.",
  createPool:"Crear pool", noPool:"No se encontró pool para este par.",
  selectTwo:"Selecciona dos tokens para buscar un pool existente",
  addNote:"Recibe tokens LP y gana 0.3% de comisiones", removeNote:"Retira liquidez para recuperar tokens",
  swapNote:"Tokens con impuesto (ej. HAWKY) pueden necesitar más deslizamiento. Las aprobaciones son por el monto exacto.",
  highImpact:"Impacto de precio muy alto. Puedes recibir mucho menos que el precio de mercado.",
  notEligible:"No eres elegible para este airdrop.", eligible:"Eres elegible",
  checkStatus:"Verifica tu elegibilidad", viewTx:"Ver tx", explorer:"Explorador",
  harvestWait:"Aún no se alcanza el intervalo de cosecha.", tokenNotListed:"Token no listado.",
  loadingLocks:"Cargando bloqueos desde la cadena…", loadingFarms:"Cargando granjas desde la cadena…",
  loadingPools:"Cargando pools…", loadingTokens:"Cargando tokens…", searching:"Buscando…",
  invalidAddress:"Ingresa una dirección válida.", invalidAmount:"Ingresa un monto válido.",
  futureDate:"La fecha de desbloqueo debe ser futura.", invalidWithdrawer:"El beneficiario no es válido.",
  tradeInstant:"Opera tokens al instante", noTokens:"No se encontraron tokens.", posValue:"Valor actual de la posición", inWallet:"En la cartera", stakedInFarm:"En la granja", pooled:"En el pool", share:"Participación", netDeposited:"Depósito neto (est.)", gainEst:"Diferencia vs depósito (est., incl. comisiones y precio)", feeNote:"Las comisiones no se pagan aparte: hacen crecer las cantidades del pool. La estimación compara las cantidades actuales con el depósito neto del historial del explorador.", loadingPositions:"Cargando posiciones…", couldNotLoad:"No se pudieron cargar las posiciones: ", footerNote:"Frontend de QomSwap en QL1 desarrollado por la comunidad. No oficial. Verifica siempre las direcciones antes de firmar.",
});

let lang = localStorage.getItem("qomswap-lang") || (navigator.language || "en").slice(0, 2);
if (!I18N[lang]) lang = "en";
function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }
function applyI18nStatic() {
  $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  const sel = $("#lang-select");
  if (sel) sel.value = lang;
  document.documentElement.lang = lang;
}

/* ---------- state ---------- */
let readProvider = null;
let wallet = { account: null, provider: null, signer: null, chainId: null };
let settings = { slippage: 0.5, deadlineMin: 20 };
try { Object.assign(settings, JSON.parse(localStorage.getItem("qomswap-settings") || "{}")); } catch (e) {}
const customTokens = (() => { try { return JSON.parse(localStorage.getItem("qomswap-custom-tokens") || "[]"); } catch (e) { return []; } })();
function allTokens() { return TOKENS.concat(customTokens); }
function tokenByAddress(a) {
  if (!a) return null;
  if (a === "NATIVE") return NATIVE;
  return allTokens().find(t => t.address.toLowerCase() === a.toLowerCase()) || null;
}
function wrapAddr(t) { return t.native ? WQOM : t.address; }

/* ---------- utils ---------- */
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function shortAddr(a) { return a ? a.slice(0, 6) + "…" + a.slice(-4) : ""; }
function fmtSmall(x) {
  // Full decimal notation for tiny prices: 3.3e-9 -> 0.00000000330
  const ax = Math.abs(x);
  const decimals = Math.min(18, Math.max(6, -Math.floor(Math.log10(ax)) + 2));
  let str = x.toFixed(decimals);
  if (str.includes(".")) str = str.replace(/0+$/, "").replace(/\.$/, "");
  return str;
}
function fmtNum(x, dp) {
  if (x == null || !isFinite(x)) return "—";
  if (x !== 0 && Math.abs(x) < 0.0001) return fmtSmall(x);
  return x.toLocaleString("en-US", { maximumFractionDigits: dp == null ? 6 : dp });
}
function fmtUsd(x) {
  if (x == null || !isFinite(x)) return "—";
  if (x !== 0 && Math.abs(x) < 0.01) return "$" + fmtSmall(x);
  return "$" + x.toLocaleString("en-US", { maximumFractionDigits: 2 });
}
function parseAmount(str, decimals) {
  if (!str || !/^\d*\.?\d*$/.test(str.trim()) || str.trim() === "." ) return null;
  try { return ethers.utils.parseUnits(str.trim(), decimals); } catch (e) { return null; }
}
function fmtUnits(bn, decimals, dp) {
  if (!bn) return "0";
  const s = ethers.utils.formatUnits(bn, decimals);
  const n = parseFloat(s);
  if (n === 0) return "0";
  if (Math.abs(n) < 0.000001) return fmtSmall(n);
  return n.toLocaleString("en-US", { maximumFractionDigits: dp == null ? 6 : dp });
}
const toastSeen = {};
function toast(msg, kind, txHash) {
  const key = (kind || "") + "|" + msg;
  const now = Date.now();
  if (!txHash && toastSeen[key] && now - toastSeen[key] < 4000) return;
  toastSeen[key] = now;
  const root = $("#toast-root");
  while (root.children.length >= 3) root.firstChild.remove();
  const el = document.createElement("div");
  el.className = "toast " + (kind || "");
  el.innerHTML = esc(msg) + (txHash ? ' <a href="' + CHAIN.explorer + "/tx/" + esc(txHash) + '" target="_blank" rel="noopener">' + t("viewTx") + '</a>' : "");
  root.appendChild(el);
  setTimeout(() => el.remove(), kind === "error" ? 12000 : 7000);
}
function friendlyError(e) {
  const raw = (e && (e.reason || e.message)) || String(e);
  if (/user rejected|denied/i.test(raw)) return "Transaction rejected in wallet.";
  if (/insufficient funds/i.test(raw)) return "Insufficient QOM for gas + amount. QL1 minimum gas price is 18 QOM/gas.";
  if (/INSUFFICIENT_OUTPUT_AMOUNT|Too little received/i.test(raw)) return "Price moved beyond your slippage tolerance. Increase slippage or reduce the amount.";
  if (/INSUFFICIENT_INPUT_AMOUNT|Too much requested/i.test(raw)) return "Not enough input for the requested output (price moved).";
  if (/INSUFFICIENT_LIQUIDITY/i.test(raw)) return "Insufficient liquidity for this trade.";
  if (/EXPIRED/i.test(raw)) return "Transaction deadline expired. Please retry.";
  if (/TRANSFER_FROM_FAILED|transfer amount exceeds allowance/i.test(raw)) return "Token transfer failed — check approval and balance (taxed tokens may need higher slippage).";
  if (/execution reverted/i.test(raw)) return "Transaction would revert on-chain: " + raw.slice(0, 200);
  return raw.slice(0, 300);
}
async function rpcCall(fn, tries) {
  let last;
  for (let i = 0; i < (tries || 3); i++) {
    try { return await fn(); } catch (e) {
      last = e;
      if (/execution reverted|CALL_EXCEPTION/i.test(e.message || "")) throw e;
      await new Promise(r => setTimeout(r, 600 * (i + 1)));
    }
  }
  throw last;
}
function getRead() {
  if (!readProvider) {
    // Fetch-based transport: the QL1 RPC drops some default HTTP clients,
    // which is a source of "missing response" errors in other frontends.
    class FetchProvider extends ethers.providers.StaticJsonRpcProvider {
      constructor(url, network) {
        super(url, network);
        this._queue = [];
        this._flushScheduled = false;
        this._nextId = 1;
      }
      // Batch all calls made in the same tick into one HTTP request.
      // The QL1 RPC is slow per-request; batching is the big win.
      send(method, params) {
        return new Promise((resolve, reject) => {
          this._queue.push({ method, params, resolve, reject });
          if (!this._flushScheduled) {
            this._flushScheduled = true;
            setTimeout(() => this._flush(), 0);
          }
        });
      }
      async _flush() {
        this._flushScheduled = false;
        const batch = this._queue.splice(0);
        if (!batch.length) return;
        const payload = batch.map((b, i) => ({ jsonrpc: "2.0", id: i + 1, method: b.method, params: b.params }));
        let last;
        for (const url of CHAIN.rpcs) {
          try {
            const res = await fetch(url, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(batch.length === 1 ? payload[0] : payload),
            });
            if (!res.ok) throw new Error("RPC HTTP " + res.status);
            const j = await res.json();
            const arr = Array.isArray(j) ? j : [j];
            const byId = {};
            arr.forEach(r => { byId[r.id] = r; });
            batch.forEach((b, i) => {
              const r = byId[i + 1];
              if (!r) { b.reject(new Error("RPC missing response")); return; }
              if (r.error) {
                const err = new Error(r.error.message || "RPC error");
                err.code = r.error.code; err.data = r.error.data;
                b.reject(err);
              } else b.resolve(r.result);
            });
            return;
          } catch (e) { last = e; }
        }
        batch.forEach(b => b.reject(last));
      }
    }
    readProvider = new FetchProvider(CHAIN.rpcs[0], CHAIN.id);
  }
  return readProvider;
}
function contract(address, abi, signer) {
  return new ethers.Contract(address, abi, signer || getRead());
}
async function tokenBalance(token, account) {
  if (!account) return null;
  if (token.native) return rpcCall(() => getRead().getBalance(account));
  return rpcCall(() => contract(token.address, ERC20_ABI).balanceOf(account));
}
async function ensureAllowance(token, spender, amount) {
  if (token.native) return;
  const c = contract(token.address, ERC20_ABI, wallet.signer);
  const cur = await rpcCall(() => c.allowance(wallet.account, spender));
  if (cur.gte(amount)) return;
  toast("Approving " + token.symbol + "…");
  const tx = await c.approve(spender, amount);
  await tx.wait();
  toast(token.symbol + " approved.", "success", tx.hash);
}
function deadline() { return Math.floor(Date.now() / 1000) + settings.deadlineMin * 60; }
function applySlippage(bn, isMin) {
  const bps = Math.round(settings.slippage * 100);
  return isMin ? bn.mul(10000 - bps).div(10000) : bn.mul(10000 + bps).div(10000);
}

/* ---------- wallet ---------- */
async function connectWallet() {
  if (!window.ethereum) { toast("No wallet found. Install MetaMask or open in a wallet browser.", "error"); return; }
  try {
    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    wallet.provider = new ethers.providers.Web3Provider(window.ethereum);
    wallet.signer = wallet.provider.getSigner();
    wallet.account = accounts[0];
    wallet.chainId = parseInt(await window.ethereum.request({ method: "eth_chainId" }), 16);
    if (wallet.chainId !== CHAIN.id) await switchToQL1();
    updateConnectBtn();
    toast("Connected " + shortAddr(wallet.account), "success");
    render();
  } catch (e) { toast(friendlyError(e), "error"); }
}
async function switchToQL1() {
  try {
    await window.ethereum.request({ method: "wallet_switchEthereumChain", params: [{ chainId: CHAIN.idHex }] });
  } catch (e) {
    if (e.code === 4902) {
      await window.ethereum.request({
        method: "wallet_addEthereumChain",
        params: [{ chainId: CHAIN.idHex, chainName: CHAIN.name, rpcUrls: CHAIN.rpcs,
          nativeCurrency: CHAIN.native, blockExplorerUrls: [CHAIN.explorer] }],
      });
    } else throw e;
  }
  wallet.chainId = CHAIN.id;
  wallet.provider = new ethers.providers.Web3Provider(window.ethereum);
  wallet.signer = wallet.provider.getSigner();
}
function updateConnectBtn() {
  const btn = $("#connect-btn");
  const badge = $("#net-badge");
  if (wallet.account) {
    btn.textContent = shortAddr(wallet.account);
    if (wallet.chainId !== CHAIN.id) { badge.textContent = "Wrong network"; badge.classList.add("wrong"); }
    else { badge.textContent = "QL1"; badge.classList.remove("wrong"); }
  } else {
    btn.textContent = t("connect");
    badge.textContent = "QL1"; badge.classList.remove("wrong");
  }
}
function requireWallet() {
  if (!wallet.account) { toast("Connect your wallet first.", "error"); connectWallet(); return false; }
  if (wallet.chainId !== CHAIN.id) { toast("Switch to QL1 network first.", "error"); switchToQL1().then(() => { updateConnectBtn(); render(); }); return false; }
  return true;
}
if (window.ethereum) {
  window.ethereum.on && window.ethereum.on("accountsChanged", a => {
    wallet.account = a && a[0] ? a[0] : null;
    if (wallet.account && window.ethereum) {
      wallet.provider = new ethers.providers.Web3Provider(window.ethereum);
      wallet.signer = wallet.provider.getSigner();
    }
    updateConnectBtn(); render();
  });
  window.ethereum.on && window.ethereum.on("chainChanged", c => {
    wallet.chainId = parseInt(c, 16); updateConnectBtn(); render();
  });
}
$("#connect-btn").addEventListener("click", () => {
  if (wallet.account && wallet.chainId !== CHAIN.id) switchToQL1().then(() => { updateConnectBtn(); render(); });
  else if (!wallet.account) connectWallet();
});
$$(".nav-item.has-menu > .nav-link").forEach(b => b.addEventListener("click", () => {
  const item = b.parentElement;
  const was = item.classList.contains("open");
  $$(".nav-item.open").forEach(i => i.classList.remove("open"));
  if (!was) item.classList.add("open");
}));
document.addEventListener("click", e => {
  if (!e.target.closest(".nav-item")) $$(".nav-item.open").forEach(i => i.classList.remove("open"));
});

/* ---------- prices ---------- */
let priceCache = { qomUsd: null, qswapUsd: null, qomUsdInfinite: null, at: 0 };
async function pairReserves(pairAddr) {
  const c = contract(pairAddr, PAIR_ABI);
  const [t0, t1, r] = await Promise.all([
    rpcCall(() => c.token0()), rpcCall(() => c.token1()), rpcCall(() => c.getReserves())]);
  return { token0: t0, token1: t1, reserve0: r[0], reserve1: r[1] };
}
async function getPairAddr(a, b) {
  const p = await rpcCall(() => contract(CONTRACTS.factory, FACTORY_ABI).getPair(a, b));
  return p === ethers.constants.AddressZero ? null : p;
}
async function refreshPrices() {
  if (Date.now() - priceCache.at < 60000 && priceCache.qomUsd) return priceCache;
  try {
    const router = contract(CONTRACTS.router, ROUTER_ABI);
    const oneB = ethers.utils.parseUnits("1000000000", 18);
    const out = await rpcCall(() => router.getAmountsOut(oneB, [WQOM, QUSDT]));
    priceCache.qomUsd = parseFloat(ethers.utils.formatUnits(out[1], 6)) / 1e9;
    const out2 = await rpcCall(() => router.getAmountsOut(ethers.utils.parseUnits("1", 18), [QSWAP, WQOM, QUSDT]));
    priceCache.qswapUsd = parseFloat(ethers.utils.formatUnits(out2[2], 6));
    priceCache.at = Date.now();
    // QOM price measured on Infinite (42 Chain): QOM/42 and 42/USDT reserves
    try {
      const inf = new ethers.providers.StaticJsonRpcProvider("https://evm-rpc.infinitedrive.xyz", 421018);
      const pairAbi = ["function getReserves() view returns (uint112,uint112,uint32)"];
      const p42usdt = new ethers.Contract("0xFac6a97837fD3Ef5876E18457eea52415296c613", pairAbi, inf);
      const pqom42 = new ethers.Contract("0x259c54ee0f0c4a90d11376444dc82f4b9ec19d15", pairAbi, inf);
      const [ra, rb] = await Promise.all([p42usdt.getReserves(), pqom42.getReserves()]);
      const usdt = parseFloat(ethers.utils.formatUnits(ra[0], 18));
      const c42 = parseFloat(ethers.utils.formatUnits(ra[1], 18));
      const qom = parseFloat(ethers.utils.formatUnits(rb[0], 18));
      const c42b = parseFloat(ethers.utils.formatUnits(rb[1], 18));
      if (usdt > 0 && c42 > 0 && qom > 0 && c42b > 0) {
        priceCache.qomUsdInfinite = (usdt / c42) / (qom / c42b);
      }
    } catch (e) { /* keep QL1 price only */ }
    const el = $("#qswap-price");
    if (el && priceCache.qswapUsd) el.textContent = "QSWAP " + fmtUsd(priceCache.qswapUsd);
  } catch (e) { /* keep stale */ }
  return priceCache;
}
async function tokenUsdPrice(token) {
  const p = await refreshPrices();
  if (token.native || token.address.toLowerCase() === WQOM.toLowerCase()) return p.qomUsd;
  if (token.address.toLowerCase() === QUSDT.toLowerCase()) return 1;
  try {
    const router = contract(CONTRACTS.router, ROUTER_ABI);
    const one = ethers.utils.parseUnits("1", token.decimals);
    const out = await rpcCall(() => router.getAmountsOut(one, [token.address, WQOM, QUSDT]), 1);
    return parseFloat(ethers.utils.formatUnits(out[2], 6));
  } catch (e) { return null; }
}

/* ---------- modals ---------- */
function openModal(html) {
  $("#modal-root").innerHTML = '<div class="modal-backdrop"><div class="modal">' + html + "</div></div>";
  $(".modal-backdrop").addEventListener("click", e => { if (e.target.classList.contains("modal-backdrop")) closeModal(); });
}
function closeModal() { $("#modal-root").innerHTML = ""; }
const TOKEN_LOGOS = {
  "NATIVE": "assets/qom.png?v=1797126993",
  "0xa26dfbf98dd1a32fae56a3d2b2d60a8a41b0bdf0": "assets/qom.png?v=1797126993",
  "0x4af41f453ead00d1cc6aa0b5b454bdeb102afc8d": "assets/qomswap.png?v=1797126938",
  "0xc276b91c0e8d10260af7b67009d2683bb7776308": "assets/usdt.png",
  "0xb0a125e9673dc8e12bbcd0769c1257cf4a836d54": "assets/usdc.png",
  "0x8cb00ee173ae1c35d66118b7e08a69a0d4da06f2": "assets/dai.png",
  "0xd2140e16adf37194036865e90bbca1139b739d0d": "assets/caw.png",
  "0xbc85f14059d60458b614052b4a84734e463878cc": "assets/hawk.png",
  "0x2860ec7c34b29f3d2b43788c9a5f0de051f799bb": "assets/father.png",
};
function tokenIcon(t) {
  const logo = TOKEN_LOGOS[t.address === "NATIVE" ? "NATIVE" : t.address.toLowerCase()];
  if (logo) return '<img class="token-icon-img" src="' + logo + '" alt="' + esc(t.symbol) + '" loading="lazy">';
  let h = 0;
  for (const ch of t.symbol) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return '<span class="token-icon" style="background:linear-gradient(135deg,hsl(' + h + ',70%,45%),hsl(' + ((h + 60) % 360) + ',70%,35%))">' +
    esc(t.symbol.slice(0, 2).toUpperCase()) + "</span>";
}

async function openTokenSelect(onPick, excludeAddr) {
  openModal(
    '<button class="icon-btn close" id="m-close">✕</button><h3>' + t("selectToken") + '</h3>' +
    '<input class="search-input" id="token-search" placeholder="' + t("searchToken") + '">' +
    '<div class="common-bases" id="common-bases"></div>' +
    '<div class="token-list" id="token-list"><p class="muted center">Loading…</p></div>');
  $("#m-close").onclick = closeModal;
  const bases = ["NATIVE", QUSDT, QSWAP, "0xd2140E16aDf37194036865E90BbCA1139b739d0D"];
  $("#common-bases").innerHTML = bases.map(a => {
    const t = tokenByAddress(a); return t ? '<button class="chip" data-addr="' + esc(t.address) + '">' + esc(t.symbol) + "</button>" : "";
  }).join("");
  const balances = {};
  async function draw(filter) {
    const list = $("#token-list");
    if (!list) return;
    const f = (filter || "").trim().toLowerCase();
    let items = allTokens().filter(t =>
      (!excludeAddr || t.address.toLowerCase() !== excludeAddr.toLowerCase()) &&
      (!f || t.symbol.toLowerCase().includes(f) || t.name.toLowerCase().includes(f) || t.address.toLowerCase() === f));
    let html = items.map(t =>
      '<button class="token-row" data-addr="' + esc(t.address) + '">' + tokenIcon(t) +
      '<span><span class="sym">' + esc(t.symbol) + '</span><br><span class="name">' + esc(t.name) + "</span></span>" +
      '<span class="bal">' + (balances[t.address] != null ? esc(balances[t.address]) : "") + "</span></button>").join("");
    if (/^0x[a-fA-F0-9]{40}$/.test(f) && !items.length) {
      html = '<p class="muted center">' + t("tokenNotListed") + '</p><button class="btn btn-primary btn-block" id="import-token">Import ' + esc(shortAddr(f)) + "</button>";
    }
    list.innerHTML = html || '<p class="muted center">' + t("noTokens") + '</p>';
    $$(".token-row", list).forEach(row => row.onclick = () => { closeModal(); onPick(tokenByAddress(row.dataset.addr)); });
    const imp = $("#import-token");
    if (imp) imp.onclick = async () => {
      imp.disabled = true; imp.innerHTML = '<span class="spinner"></span> Checking contract…';
      try {
        const c = contract(f, ERC20_ABI);
        const [sym, name, dec] = await Promise.all([c.symbol(), c.name(), c.decimals()]);
        const t = { address: ethers.utils.getAddress(f), symbol: String(sym).slice(0, 16), name: String(name).slice(0, 48), decimals: Number(dec) };
        if (t.decimals > 36) throw new Error("Unusual decimals");
        customTokens.push(t);
        localStorage.setItem("qomswap-custom-tokens", JSON.stringify(customTokens));
        closeModal(); onPick(t);
      } catch (e) { toast("Could not read token contract: " + friendlyError(e), "error"); imp.disabled = false; imp.textContent = "Import"; }
    };
  }
  $$("#common-bases .chip").forEach(ch => ch.onclick = () => { closeModal(); onPick(tokenByAddress(ch.dataset.addr)); });
  $("#token-search").addEventListener("input", e => draw(e.target.value));
  draw("");
  if (wallet.account) {
    await Promise.all(allTokens().map(async t => {
      try { balances[t.address] = fmtUnits(await tokenBalance(t, wallet.account), t.decimals, 4); } catch (e) {}
    }));
    draw($("#token-search") ? $("#token-search").value : "");
  }
}
function openSettings() {
  openModal(
    '<button class="icon-btn close" id="m-close">✕</button><h3>' + t("settings") + '</h3>' +
    '<div class="setting-row"><span>' + t("slippage") + '</span><span><input id="set-slip" type="number" step="0.1" min="0.01" max="50" value="' + settings.slippage + '"> %</span></div>' +
    '<div class="common-bases">' + [0.1, 0.5, 1, 3, 5].map(v => '<button class="chip" data-slip="' + v + '">' + v + "%</button>").join("") + "</div>" +
    '<div class="setting-row"><span>' + t("deadline") + '</span><span><input id="set-dead" type="number" step="1" min="1" max="180" value="' + settings.deadlineMin + '"> min</span></div>' +
    '<p class="muted small">' + t("swapNote") + '</p>' +
    '<button class="btn btn-primary btn-block" id="set-save">' + t("save") + '</button>');
  $("#m-close").onclick = closeModal;
  $$("[data-slip]").forEach(b => b.onclick = () => { $("#set-slip").value = b.dataset.slip; });
  $("#set-save").onclick = () => {
    const s = parseFloat($("#set-slip").value), d = parseInt($("#set-dead").value, 10);
    if (!(s > 0 && s <= 50)) { toast("Slippage must be between 0.01% and 50%.", "error"); return; }
    if (!(d >= 1 && d <= 180)) { toast("Deadline must be 1–180 minutes.", "error"); return; }
    settings.slippage = s; settings.deadlineMin = d;
    localStorage.setItem("qomswap-settings", JSON.stringify(settings));
    closeModal(); toast("Settings saved.", "success"); render();
  };
}

/* ---------- swap ---------- */
const swapState = { from: NATIVE, to: tokenByAddress(QUSDT), amountIn: "", amountOut: "", exactIn: true, quote: null, error: null, busy: false };
async function findPath(fromT, toT) {
  const a = wrapAddr(fromT), b = wrapAddr(toT);
  if (a.toLowerCase() === b.toLowerCase()) return null;
  const direct = await getPairAddr(a, b);
  if (direct) return [a, b];
  for (const mid of [WQOM, QUSDT]) {
    if (mid.toLowerCase() === a.toLowerCase() || mid.toLowerCase() === b.toLowerCase()) continue;
    const [p1, p2] = await Promise.all([getPairAddr(a, mid), getPairAddr(mid, b)]);
    if (p1 && p2) return [a, mid, b];
  }
  return null;
}
async function quoteSwap() {
  const s = swapState;
  s.quote = null; s.error = null;
  const amtStr = s.exactIn ? s.amountIn : s.amountOut;
  if (!amtStr) return;
  const amt = parseAmount(amtStr, s.exactIn ? s.from.decimals : s.to.decimals);
  if (!amt || amt.isZero()) { s.error = t("invalidAmount"); return; }
  try {
    const path = await findPath(s.from, s.to);
    if (!path) { s.error = "No liquidity pair found for " + s.from.symbol + " / " + s.to.symbol + "."; return; }
    const router = contract(CONTRACTS.router, ROUTER_ABI);
    let amounts;
    if (s.exactIn) {
      amounts = await rpcCall(() => router.getAmountsOut(amt, path));
      s.amountOut = ethers.utils.formatUnits(amounts[amounts.length - 1], s.to.decimals);
    } else {
      amounts = await rpcCall(() => router.getAmountsIn(amt, path));
      s.amountIn = ethers.utils.formatUnits(amounts[0], s.from.decimals);
    }
    // price impact via reserves of first pair
    let impact = null;
    try {
      const pairAddr = await getPairAddr(path[0], path[1]);
      const pr = await pairReserves(pairAddr);
      const inIs0 = pr.token0.toLowerCase() === path[0].toLowerCase();
      const rIn = inIs0 ? pr.reserve0 : pr.reserve1;
      const rOut = inIs0 ? pr.reserve1 : pr.reserve0;
      const amtIn = amounts[0], amtOut1 = amounts[1];
      const midPrice = parseFloat(ethers.utils.formatUnits(rOut, 18)) / parseFloat(ethers.utils.formatUnits(rIn, 18));
      const execPrice = parseFloat(ethers.utils.formatUnits(amtOut1, 18)) / parseFloat(ethers.utils.formatUnits(amtIn, 18));
      if (midPrice > 0) impact = Math.max(0, (1 - execPrice / midPrice) * 100);
    } catch (e) {}
    s.quote = { path, amounts, impact };
  } catch (e) {
    s.error = /INSUFFICIENT_LIQUIDITY/.test(e.message || "")
      ? "Insufficient liquidity for this amount."
      : "Could not get a quote: " + friendlyError(e);
  }
}
function pctButtons(id) {
  return [25, 50, 75].map(p =>
    '<button class="pct-btn" data-pct-for="' + id + '" data-pct="' + p + '">' + p + '%</button>').join("") +
    '<button class="pct-btn" data-pct-for="' + id + '" data-pct="100">' + t("max") + "</button>";
}
function currencyBox(id, token, value, balance) {
  return '<div class="currency-box"><div class="currency-top">' +
    '<button class="token-select" id="' + id + '-token">' + tokenIcon(token) + esc(token.symbol) + " ▾</button>" +
    '<input class="currency-input" id="' + id + '-amount" inputmode="decimal" placeholder="0.0" value="' + esc(value) + '">' +
    '</div><div class="currency-bottom"><span class="pct-row" id="' + id + '-pct"></span><span id="' + id + '-usd"></span><span>' +
    (balance != null ? t("balance") + ": " + esc(balance) + '<button class="max-btn" id="' + id + '-max">' + t("max") + '</button>' : "") +
    "</span></div></div>";
}
async function pageSwap() {
  const s = swapState;
  const app = $("#app");
  app.innerHTML =
    '<div class="swap-wrap"><div class="tabs"><a href="#/swap" class="active">⇄ ' + t("swap") + '</a><a href="#/liquidity">💧 ' + t("liquidity") + '</a></div>' +
    '<div class="card"><div class="swap-head"><h2>' + t("swap") + '</h2><button class="icon-btn" id="swap-settings" title="Settings">⚙</button></div>' +
    '<p class="muted small" style="margin:0 0 16px">' + t("tradeInstant") + '</p>' +
    currencyBox("from", s.from, s.amountIn, null) +
    '<div class="swap-arrow"><button id="swap-flip" title="Flip">⇅</button></div>' +
    currencyBox("to", s.to, s.amountOut, null) +
    '<div id="swap-msg"></div><div class="swap-details" id="swap-details"></div>' +
    '<button class="btn btn-primary btn-block" id="swap-btn">' + t("enterAmount") + '</button></div>' +
    '<p class="muted small center" style="margin-top:16px">Router: <a href="' + CHAIN.explorer + "/address/" + CONTRACTS.router + '" target="_blank" rel="noopener">' + shortAddr(CONTRACTS.router) + "</a> · Fee 0.3%</p></div>";
  let balFrom = null, balTo = null;
  const pctEl = $("#from-pct");
  if (pctEl) {
    pctEl.innerHTML = pctButtons("from");
    $$('[data-pct-for="from"]').forEach(b => b.onclick = () => {
      if (!balFrom) { toast(t("connect"), "error"); return; }
      let v = balFrom;
      if (s.from.native) { const keep = ethers.utils.parseUnits("5000000", 18); v = balFrom.gt(keep) ? balFrom.sub(keep) : ethers.BigNumber.from(0); }
      v = v.mul(parseInt(b.dataset.pct, 10)).div(100);
      s.amountIn = ethers.utils.formatUnits(v, s.from.decimals); s.exactIn = true;
      $("#from-amount").value = s.amountIn; updateQuote();
    });
  }
  async function refreshBalances() {
    if (!wallet.account) return;
    try {
      balFrom = await tokenBalance(s.from, wallet.account);
      balTo = await tokenBalance(s.to, wallet.account);
      const fb = $("#from-amount"); if (!fb) return;
      fb.closest(".currency-box").querySelector(".currency-bottom span:last-child").innerHTML =
        t("balance") + ": " + esc(fmtUnits(balFrom, s.from.decimals, 6));
      $("#to-amount").closest(".currency-box").querySelector(".currency-bottom span:last-child").textContent =
        t("balance") + ": " + fmtUnits(balTo, s.to.decimals, 6);
    } catch (e) {}
  }
  let quoteTimer = null;
  async function updateQuote() {
    const btn = $("#swap-btn"), msg = $("#swap-msg"), det = $("#swap-details");
    if (!btn) return;
    if (!s.amountIn && !s.amountOut) { btn.textContent = t("enterAmount"); btn.disabled = true; msg.innerHTML = ""; det.innerHTML = ""; return; }
    btn.innerHTML = '<span class="spinner"></span> Getting quote…'; btn.disabled = true;
    await quoteSwap();
    if (!$("#swap-btn")) return;
    const toEl = $("#to-amount"), fromEl = $("#from-amount");
    if (document.activeElement !== toEl) toEl.value = s.amountOut;
    if (document.activeElement !== fromEl) fromEl.value = s.amountIn;
    if (s.error) {
      msg.innerHTML = '<div class="error-box">' + esc(s.error) + "</div>";
      det.innerHTML = ""; btn.textContent = t("swap"); btn.disabled = true; return;
    }
    msg.innerHTML = "";
    const q = s.quote;
    const rate = parseFloat(s.amountIn) > 0 ? parseFloat(s.amountOut) / parseFloat(s.amountIn) : 0;
    const minOut = applySlippage(q.amounts[q.amounts.length - 1], true);
    const maxIn = applySlippage(q.amounts[0], false);
    let rows =
      '<div class="row"><span>' + t("price") + '</span><span>1 ' + esc(s.from.symbol) + " = " + fmtNum(rate) + " " + esc(s.to.symbol) + "</span></div>" +
      (s.exactIn
        ? '<div class="row"><span>' + t("minReceived") + '</span><span>' + fmtUnits(minOut, s.to.decimals) + " " + esc(s.to.symbol) + "</span></div>"
        : '<div class="row"><span>' + t("maxSold") + '</span><span>' + fmtUnits(maxIn, s.from.decimals) + " " + esc(s.from.symbol) + "</span></div>") +
      '<div class="row"><span>' + t("slippage") + '</span><span>' + settings.slippage + "%</span></div>";
    if (q.impact != null) {
      const cls = q.impact > 5 ? "impact-high" : q.impact > 1 ? "impact-med" : "";
      rows += '<div class="row"><span>' + t("priceImpact") + '</span><span class="' + cls + '">' + q.impact.toFixed(2) + "%</span></div>";
      if (q.impact > 15) msg.innerHTML = '<div class="warn-box">' + t("highImpact") + '</div>';
    }
    if (q.path.length > 2) rows += '<div class="row"><span>' + t("route") + '</span><span>' + q.path.map(a => { const t = tokenByAddress(a); return t ? esc(t.symbol) : shortAddr(a); }).join(" → ") + "</span></div>";
    det.innerHTML = rows;
    const amtIn = q.amounts[0];
    if (!wallet.account) { btn.textContent = t("connect"); btn.disabled = false; }
    else if (wallet.chainId !== CHAIN.id) { btn.textContent = t("switchNetwork"); btn.disabled = false; }
    else if (balFrom && amtIn.gt(balFrom)) { btn.textContent = "Insufficient " + s.from.symbol + " balance"; btn.disabled = true; }
    else { btn.textContent = t("swap"); btn.disabled = s.busy; }
    refreshPrices().then(async p => {
      const fu = $("#from-usd"), tu = $("#to-usd");
      if (!fu) return;
      const [pf, pt] = await Promise.all([tokenUsdPrice(s.from), tokenUsdPrice(s.to)]);
      if (pf && parseFloat(s.amountIn)) fu.textContent = "≈ " + fmtUsd(pf * parseFloat(s.amountIn));
      if (pt && parseFloat(s.amountOut)) tu.textContent = "≈ " + fmtUsd(pt * parseFloat(s.amountOut));
    });
  }
  function scheduleQuote() { clearTimeout(quoteTimer); quoteTimer = setTimeout(updateQuote, 450); }
  $("#from-amount").addEventListener("input", e => { s.amountIn = e.target.value; s.exactIn = true; scheduleQuote(); });
  $("#to-amount").addEventListener("input", e => { s.amountOut = e.target.value; s.exactIn = false; scheduleQuote(); });
  $("#from-token").onclick = () => openTokenSelect(t => {
    if (t.address === s.to.address) { s.to = s.from; }
    s.from = t; pageSwap();
  }, s.to.address);
  $("#to-token").onclick = () => openTokenSelect(t => {
    if (t.address === s.from.address) { s.from = s.to; }
    s.to = t; pageSwap();
  }, s.from.address);
  $("#swap-flip").onclick = () => {
    [s.from, s.to] = [s.to, s.from];
    [s.amountIn, s.amountOut] = [s.amountOut, s.amountIn];
    s.exactIn = !s.exactIn;
    pageSwap();
  };
  $("#swap-settings").onclick = openSettings;
  $("#swap-btn").onclick = async () => {
    if (!wallet.account) return connectWallet();
    if (wallet.chainId !== CHAIN.id) { await switchToQL1(); updateConnectBtn(); return pageSwap(); }
    if (!s.quote || s.busy) return;
    s.busy = true;
    const btn = $("#swap-btn");
    try {
      const router = contract(CONTRACTS.router, ROUTER_ABI, wallet.signer);
      const q = s.quote, dl = deadline();
      let tx;
      if (s.exactIn) {
        const amtIn = q.amounts[0];
        const minOut = applySlippage(q.amounts[q.amounts.length - 1], true);
        if (s.from.native) {
          btn.innerHTML = '<span class="spinner"></span> Confirm in wallet…';
          tx = await router.swapExactETHForTokensSupportingFeeOnTransferTokens(minOut, q.path, wallet.account, dl, { value: amtIn });
        } else {
          btn.innerHTML = '<span class="spinner"></span> Checking approval…';
          await ensureAllowance(s.from, CONTRACTS.router, amtIn);
          btn.innerHTML = '<span class="spinner"></span> Confirm in wallet…';
          tx = s.to.native
            ? await router.swapExactTokensForETHSupportingFeeOnTransferTokens(amtIn, minOut, q.path, wallet.account, dl)
            : await router.swapExactTokensForTokensSupportingFeeOnTransferTokens(amtIn, minOut, q.path, wallet.account, dl);
        }
      } else {
        const amtOut = q.amounts[q.amounts.length - 1];
        const maxIn = applySlippage(q.amounts[0], false);
        if (s.from.native) {
          btn.innerHTML = '<span class="spinner"></span> Confirm in wallet…';
          tx = await router.swapETHForExactTokens(amtOut, q.path, wallet.account, dl, { value: maxIn });
        } else {
          btn.innerHTML = '<span class="spinner"></span> Checking approval…';
          await ensureAllowance(s.from, CONTRACTS.router, maxIn);
          btn.innerHTML = '<span class="spinner"></span> Confirm in wallet…';
          tx = s.to.native
            ? await router.swapTokensForExactETH(amtOut, maxIn, q.path, wallet.account, dl)
            : await router.swapTokensForExactTokens(amtOut, maxIn, q.path, wallet.account, dl);
        }
      }
      btn.innerHTML = '<span class="spinner"></span> Swapping…';
      const receipt = await tx.wait();
      toast("Swap complete.", "success", receipt.transactionHash);
      s.amountIn = ""; s.amountOut = ""; s.quote = null;
      pageSwap();
    } catch (e) {
      toast(friendlyError(e), "error");
    } finally {
      s.busy = false;
      const b = $("#swap-btn"); if (b) updateQuote();
    }
  };
  refreshBalances();
  if (s.amountIn || s.amountOut) updateQuote();
  else { $("#swap-btn").disabled = true; }
}

/* ---------- liquidity ---------- */
const liqState = { a: NATIVE, b: tokenByAddress(QUSDT), amtA: "", amtB: "" };
async function knownPairs() {
  // pairs among listed tokens that exist, checked via factory (cached)
  if (knownPairs.cache) return knownPairs.cache;
  const bases = [WQOM, QUSDT, QSWAP];
  const toks = allTokens().filter(t => !t.native);
  const jobs = [];
  for (const t of toks) for (const base of bases) {
    if (t.address.toLowerCase() === base.toLowerCase()) continue;
    jobs.push(getPairAddr(t.address, base).then(p => p ? { pair: p, a: t, b: tokenByAddress(base) } : null).catch(() => null));
  }
  const found = (await Promise.all(jobs)).filter(Boolean);
  const seen = new Set(); const out = [];
  for (const f of found) { if (!seen.has(f.pair.toLowerCase())) { seen.add(f.pair.toLowerCase()); out.push(f); } }
  knownPairs.cache = out;
  return out;
}
async function netDeposited(user, pair, tokenAddr, decimals) {
  // Net token amount user sent to the pair minus received back (explorer history).
  try {
    const url = CHAIN.explorer + "/api/v2/addresses/" + user +
      "/token-transfers?type=ERC-20&token=" + tokenAddr;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    let net = 0;
    const u = user.toLowerCase(), pr = pair.toLowerCase();
    for (const it of (data.items || [])) {
      const from = (it.from && it.from.hash || "").toLowerCase();
      const to = (it.to && it.to.hash || "").toLowerCase();
      const val = parseFloat(ethers.utils.formatUnits(it.total.value, decimals));
      if (from === u && to === pr) net += val;
      else if (from === pr && to === u) net -= val;
    }
    return net;
  } catch (e) { return null; }
}
async function pageLiquidity() {
  const app = $("#app");
  app.innerHTML =
    '<div class="swap-wrap" style="max-width:640px"><div class="tabs"><a href="#/swap">⇄ ' + t("swap") + '</a><a href="#/liquidity" class="active">💧 ' + t("liquidity") + '</a></div>' +
    '<div class="card"><div class="swap-head"><h2>' + t("yourLiquidity") + '</h2></div>' +
    '<p class="muted small">' + t("removeNote") + '</p>' +
    '<div id="positions"><p class="muted center"><span class="spinner"></span> ' + t("loadingPositions") + '</p></div>' +
    '<a class="btn btn-primary btn-block" href="#/add" style="display:block;text-align:center;margin-top:16px">+ ' + t("addLiquidity") + '</a>' +
    '<p class="center" style="margin-top:16px"><a href="#/find">' + t("importOther") + '</a></p></div></div>';
  const box = $("#positions");
  if (!wallet.account) { box.innerHTML = '<p class="muted center">' + t("connectToSee") + '</p>'; return; }
  try {
    const [pairs, farmData] = await Promise.all([knownPairs(), loadFarms().catch(() => ({ farms: [] }))]);
    const chef = contract(CONTRACTS.masterChef, CHEF_ABI);
    const stakedByPair = {};
    await Promise.all((farmData.farms || []).map(async f => {
      try {
        const ui = await rpcCall(() => chef.userInfo(f.pid, wallet.account));
        if (ui && !ui[0].isZero()) stakedByPair[f.lpAddr.toLowerCase()] = ui[0];
      } catch (e) {}
    }));
    const rows = [];
    await Promise.all(pairs.map(async ({ pair, a, b }) => {
      try {
        const lp = contract(pair, PAIR_ABI);
        const bal = await rpcCall(() => lp.balanceOf(wallet.account));
        const staked = stakedByPair[pair.toLowerCase()] || ethers.BigNumber.from(0);
        const totalLpHeld = bal.add(staked);
        if (totalLpHeld.isZero()) return;
        const [total, pr] = await Promise.all([lp.totalSupply(), pairReserves(pair)]);
        const share = total.isZero() ? 0 : parseFloat(ethers.utils.formatUnits(totalLpHeld, 18)) / parseFloat(ethers.utils.formatUnits(total, 18));
        const aIs0 = pr.token0.toLowerCase() === wrapAddr(a).toLowerCase();
        const rA = aIs0 ? pr.reserve0 : pr.reserve1, rB = aIs0 ? pr.reserve1 : pr.reserve0;
        const amtA = rA.mul(totalLpHeld).div(total), amtB = rB.mul(totalLpHeld).div(total);
        const [pA, pB, depA, depB] = await Promise.all([
          tokenUsdPrice(a).catch(() => null), tokenUsdPrice(b).catch(() => null),
          netDeposited(wallet.account, pair, wrapAddr(a), a.decimals),
          netDeposited(wallet.account, pair, wrapAddr(b), b.decimals)]);
        const amtAf = parseFloat(ethers.utils.formatUnits(amtA, a.decimals));
        const amtBf = parseFloat(ethers.utils.formatUnits(amtB, b.decimals));
        const valueUsd = (pA != null && pB != null) ? amtAf * pA + amtBf * pB : null;
        const depUsd = (depA != null && depB != null && pA != null && pB != null)
          ? depA * pA + depB * pB : null;
        rows.push({ pair, a, b, bal, staked, share, amtA, amtB, valueUsd, depA, depB, depUsd });
      } catch (e) {}
    }));
    if (!$("#positions")) return;
    if (!rows.length) { box.innerHTML = '<p class="muted center">' + t("noLiquidity") + '</p>'; return; }
    rows.sort((x, y) => (y.valueUsd || 0) - (x.valueUsd || 0));
    box.innerHTML = rows.map(r => {
      const gain = (r.valueUsd != null && r.depUsd != null && r.depUsd > 0)
        ? r.valueUsd - r.depUsd : null;
      return '<div class="position-row"><div><strong>' + esc(r.a.symbol) + " / " + esc(r.b.symbol) + "</strong>" +
      (r.valueUsd != null ? ' <span class="pos-value">' + fmtUsd(r.valueUsd) + "</span>" : "") +
      '<div class="muted small">' + t("pooled") + " " + esc(r.a.symbol) + ": " + fmtUnits(r.amtA, r.a.decimals) +
      " · " + t("pooled") + " " + esc(r.b.symbol) + ": " + fmtUnits(r.amtB, r.b.decimals) +
      " · " + t("share") + " " + (r.share * 100).toFixed(4) + "%</div>" +
      '<div class="muted small">' + t("inWallet") + ": " + fmtUnits(r.bal, 18) + " LP" +
      (r.staked.isZero() ? "" : " · " + t("stakedInFarm") + ": " + fmtUnits(r.staked, 18) + " LP") + "</div>" +
      (r.depUsd != null && r.depUsd > 0
        ? '<div class="muted small">' + t("netDeposited") + ": " + fmtUsd(r.depUsd) +
          (gain != null ? " · " + t("gainEst") + ": " + (gain >= 0 ? "+" : "") + fmtUsd(gain) : "") + "</div>"
        : "") +
      '</div><span><a class="btn btn-sm" href="#/add/' + esc(r.a.address) + "/" + esc(r.b.address) + '">' + t("add") + '</a> ' +
      '<a class="btn btn-sm btn-secondary" href="#/remove/' + esc(r.pair) + '">' + t("remove") + "</a></span></div>";
    }).join("") + '<p class="muted small" style="margin-top:12px">' + t("feeNote") + "</p>";
  } catch (e) {
    if ($("#positions")) box.innerHTML = '<div class="error-box">' + t("couldNotLoad") + esc(friendlyError(e)) + "</div>";
  }
}
async function pageAdd(params) {
  const s = liqState;
  if (params && params[0]) { const t = tokenByAddress(params[0]); if (t) s.a = t; }
  if (params && params[1]) { const t = tokenByAddress(params[1]); if (t) s.b = t; }
  const app = $("#app");
  app.innerHTML =
    '<div class="swap-wrap"><p><a href="#/liquidity">← ' + t("back") + '</a></p><div class="card">' +
    '<div class="swap-head"><h2>' + t("addLiquidity") + '</h2><button class="icon-btn" id="liq-settings">⚙</button></div>' +
    '<p class="muted small">' + t("addNote") + '</p>' +
    currencyBox("la", s.a, s.amtA, null) +
    '<div class="swap-arrow"><button disabled>+</button></div>' +
    currencyBox("lb", s.b, s.amtB, null) +
    '<div id="liq-msg"></div><div class="swap-details" id="liq-details"></div>' +
    '<button class="btn btn-primary btn-block" id="liq-btn">' + t("enterAmounts") + '</button></div></div>';
  let reserves = null, pairAddr = null, balA = null, balB = null;
  [["la", () => balA, () => s.a, "a"], ["lb", () => balB, () => s.b, "b"]].forEach(([id, getBal, getTok, which]) => {
    const el = $("#" + id + "-pct");
    if (!el) return;
    el.innerHTML = pctButtons(id);
    $$('[data-pct-for="' + id + '"]').forEach(b => b.onclick = () => {
      const bal = getBal(), tok = getTok();
      if (!bal) { toast(t("connect"), "error"); return; }
      let v = bal;
      if (tok.native) { const keep = ethers.utils.parseUnits("5000000", 18); v = bal.gt(keep) ? bal.sub(keep) : ethers.BigNumber.from(0); }
      v = v.mul(parseInt(b.dataset.pct, 10)).div(100);
      const str = ethers.utils.formatUnits(v, tok.decimals);
      if (which === "a") { s.amtA = str; $("#la-amount").value = str; }
      else { s.amtB = str; $("#lb-amount").value = str; }
      onInput(which);
    });
  });
  async function loadPair() {
    pairAddr = await getPairAddr(wrapAddr(s.a), wrapAddr(s.b)).catch(() => null);
    reserves = null;
    if (pairAddr) {
      try {
        const pr = await pairReserves(pairAddr);
        const aIs0 = pr.token0.toLowerCase() === wrapAddr(s.a).toLowerCase();
        reserves = { rA: aIs0 ? pr.reserve0 : pr.reserve1, rB: aIs0 ? pr.reserve1 : pr.reserve0 };
        if (reserves.rA.isZero() || reserves.rB.isZero()) reserves = null;
      } catch (e) {}
    }
    updateDetails();
  }
  function updateDetails() {
    const det = $("#liq-details"), btn = $("#liq-btn"), msg = $("#liq-msg");
    if (!det) return;
    const amtA = parseAmount(s.amtA, s.a.decimals), amtB = parseAmount(s.amtB, s.b.decimals);
    let rows = "";
    if (reserves) {
      const price = parseFloat(ethers.utils.formatUnits(reserves.rB, s.b.decimals)) / parseFloat(ethers.utils.formatUnits(reserves.rA, s.a.decimals));
      rows += '<div class="row"><span>' + t("poolPrice") + '</span><span>1 ' + esc(s.a.symbol) + " = " + fmtNum(price) + " " + esc(s.b.symbol) + "</span></div>";
    } else if (pairAddr) rows += '<div class="row"><span>Pool</span><span>Empty pool — you set the initial price</span></div>';
    else rows += '<div class="row"><span>Pool</span><span>New pool — you set the initial price</span></div>';
    det.innerHTML = rows;
    msg.innerHTML = "";
    if (!amtA || !amtB || amtA.isZero() || amtB.isZero()) { btn.textContent = t("enterAmounts"); btn.disabled = true; return; }
    if (!wallet.account) { btn.textContent = t("connect"); btn.disabled = false; return; }
    if (wallet.chainId !== CHAIN.id) { btn.textContent = t("switchNetwork"); btn.disabled = false; return; }
    if (balA && amtA.gt(balA)) { btn.textContent = "Insufficient " + s.a.symbol; btn.disabled = true; return; }
    if (balB && amtB.gt(balB)) { btn.textContent = "Insufficient " + s.b.symbol; btn.disabled = true; return; }
    btn.textContent = t("supply"); btn.disabled = false;
  }
  function onInput(which) {
    if (!reserves) { updateDetails(); return; }
    if (which === "a") {
      const amtA = parseAmount(s.amtA, s.a.decimals);
      if (amtA) s.amtB = ethers.utils.formatUnits(amtA.mul(reserves.rB).div(reserves.rA), s.b.decimals);
      const el = $("#lb-amount"); if (el && document.activeElement !== el) el.value = s.amtB;
    } else {
      const amtB = parseAmount(s.amtB, s.b.decimals);
      if (amtB) s.amtA = ethers.utils.formatUnits(amtB.mul(reserves.rA).div(reserves.rB), s.a.decimals);
      const el = $("#la-amount"); if (el && document.activeElement !== el) el.value = s.amtA;
    }
    updateDetails();
  }
  $("#la-amount").addEventListener("input", e => { s.amtA = e.target.value; onInput("a"); });
  $("#lb-amount").addEventListener("input", e => { s.amtB = e.target.value; onInput("b"); });
  $("#la-token").onclick = () => openTokenSelect(t => { if (t.address === s.b.address) s.b = s.a; s.a = t; pageAdd(); }, s.b.address);
  $("#lb-token").onclick = () => openTokenSelect(t => { if (t.address === s.a.address) s.a = s.b; s.b = t; pageAdd(); }, s.a.address);
  $("#liq-settings").onclick = openSettings;
  $("#liq-btn").onclick = async () => {
    if (!wallet.account) return connectWallet();
    if (wallet.chainId !== CHAIN.id) { await switchToQL1(); updateConnectBtn(); return pageAdd(); }
    const amtA = parseAmount(s.amtA, s.a.decimals), amtB = parseAmount(s.amtB, s.b.decimals);
    const btn = $("#liq-btn"); btn.disabled = true;
    try {
      const router = contract(CONTRACTS.router, ROUTER_ABI, wallet.signer);
      const minA = applySlippage(amtA, true), minB = applySlippage(amtB, true), dl = deadline();
      let tx;
      if (s.a.native || s.b.native) {
        const tok = s.a.native ? s.b : s.a;
        const amtTok = s.a.native ? amtB : amtA, minTok = s.a.native ? minB : minA;
        const amtEth = s.a.native ? amtA : amtB, minEth = s.a.native ? minA : minB;
        btn.innerHTML = '<span class="spinner"></span> Checking approval…';
        await ensureAllowance(tok, CONTRACTS.router, amtTok);
        btn.innerHTML = '<span class="spinner"></span> Confirm in wallet…';
        tx = await router.addLiquidityETH(tok.address, amtTok, minTok, minEth, wallet.account, dl, { value: amtEth });
      } else {
        btn.innerHTML = '<span class="spinner"></span> Checking approvals…';
        await ensureAllowance(s.a, CONTRACTS.router, amtA);
        await ensureAllowance(s.b, CONTRACTS.router, amtB);
        btn.innerHTML = '<span class="spinner"></span> Confirm in wallet…';
        tx = await router.addLiquidity(s.a.address, s.b.address, amtA, amtB, minA, minB, wallet.account, dl);
      }
      btn.innerHTML = '<span class="spinner"></span> Supplying…';
      const receipt = await tx.wait();
      toast("Liquidity added.", "success", receipt.transactionHash);
      s.amtA = ""; s.amtB = "";
      location.hash = "#/liquidity";
    } catch (e) { toast(friendlyError(e), "error"); btn.disabled = false; updateDetails(); }
  };
  if (wallet.account) {
    try {
      balA = await tokenBalance(s.a, wallet.account);
      balB = await tokenBalance(s.b, wallet.account);
      const setBal = (id, bal, dec) => {
        const el = $("#" + id + "-amount");
        if (el) el.closest(".currency-box").querySelector(".currency-bottom span:last-child").innerHTML =
          t("balance") + ": " + esc(fmtUnits(bal, dec, 6));
      };
      setBal("la", balA, s.a.decimals); setBal("lb", balB, s.b.decimals);
    } catch (e) {}
  }
  await loadPair();
}
async function pageRemove(params) {
  const pairAddr = params && params[0];
  const app = $("#app");
  if (!pairAddr || !/^0x[a-fA-F0-9]{40}$/.test(pairAddr)) { location.hash = "#/liquidity"; return; }
  app.innerHTML = '<div class="swap-wrap"><p><a href="#/liquidity">← ' + t("back") + '</a></p><div class="card">' +
    '<div class="swap-head"><h2>' + t("removeLiquidity") + '</h2><button class="icon-btn" id="rm-settings">⚙</button></div>' +
    '<div id="rm-body"><p class="muted center"><span class="spinner"></span> Loading pool…</p></div></div></div>';
  $("#rm-settings").onclick = openSettings;
  try {
    const lp = contract(pairAddr, PAIR_ABI);
    const pr = await pairReserves(pairAddr);
    const t0 = tokenByAddress(pr.token0) || { address: pr.token0, symbol: shortAddr(pr.token0), decimals: 18 };
    const t1 = tokenByAddress(pr.token1) || { address: pr.token1, symbol: shortAddr(pr.token1), decimals: 18 };
    const total = await rpcCall(() => lp.totalSupply());
    const bal = wallet.account ? await rpcCall(() => lp.balanceOf(wallet.account)) : ethers.BigNumber.from(0);
    let pct = 100;
    function draw() {
      const body = $("#rm-body"); if (!body) return;
      const amtLp = bal.mul(pct).div(100);
      const out0 = total.isZero() ? ethers.BigNumber.from(0) : pr.reserve0.mul(amtLp).div(total);
      const out1 = total.isZero() ? ethers.BigNumber.from(0) : pr.reserve1.mul(amtLp).div(total);
      body.innerHTML =
        '<p class="muted">' + esc(t0.symbol) + " / " + esc(t1.symbol) + " · Your LP: " + fmtUnits(bal, 18) + "</p>" +
        '<div style="font-size:40px;font-weight:800" id="rm-pct-label">' + pct + "%</div>" +
        '<input type="range" class="range" id="rm-range" min="0" max="100" value="' + pct + '">' +
        '<div class="pct-row">' + [25, 50, 75, 100].map(v => '<button class="chip" data-pct="' + v + '">' + v + "%</button>").join("") + "</div>" +
        '<div class="swap-details">' +
        '<div class="row"><span>' + t("youReceive") + '</span><span>' + fmtUnits(out0, t0.decimals) + " " + esc(t0.symbol) + "</span></div>" +
        '<div class="row"><span></span><span>' + fmtUnits(out1, t1.decimals) + " " + esc(t1.symbol) + "</span></div></div>" +
        '<button class="btn btn-primary btn-block" id="rm-btn"' + (bal.isZero() || pct === 0 ? " disabled" : "") + ">" +
        (!wallet.account ? "Connect Wallet" : bal.isZero() ? "No LP balance" : "Remove") + "</button>";
      $("#rm-range").addEventListener("input", e => { pct = parseInt(e.target.value, 10); draw(); });
      $$("[data-pct]").forEach(b => b.onclick = () => { pct = parseInt(b.dataset.pct, 10); draw(); });
      const btn = $("#rm-btn");
      if (btn) btn.onclick = async () => {
        if (!wallet.account) return connectWallet();
        if (!requireWallet()) return;
        btn.disabled = true;
        try {
          const amtLp2 = bal.mul(pct).div(100);
          const min0 = applySlippage(pr.reserve0.mul(amtLp2).div(total), true);
          const min1 = applySlippage(pr.reserve1.mul(amtLp2).div(total), true);
          btn.innerHTML = '<span class="spinner"></span> Checking approval…';
          const lpSigner = contract(pairAddr, PAIR_ABI, wallet.signer);
          const cur = await rpcCall(() => lpSigner.allowance(wallet.account, CONTRACTS.router));
          if (cur.lt(amtLp2)) { const atx = await lpSigner.approve(CONTRACTS.router, amtLp2); await atx.wait(); }
          const router = contract(CONTRACTS.router, ROUTER_ABI, wallet.signer);
          btn.innerHTML = '<span class="spinner"></span> Confirm in wallet…';
          let tx;
          const wqomIs0 = pr.token0.toLowerCase() === WQOM.toLowerCase();
          const wqomIs1 = pr.token1.toLowerCase() === WQOM.toLowerCase();
          if (wqomIs0 || wqomIs1) {
            const tok = wqomIs0 ? t1 : t0;
            const minTok = wqomIs0 ? min1 : min0, minEth = wqomIs0 ? min0 : min1;
            try {
              tx = await router.removeLiquidityETH(tok.address, amtLp2, minTok, minEth, wallet.account, deadline());
            } catch (e) {
              if (/user rejected/i.test(e.message || "")) throw e;
              tx = await router.removeLiquidityETHSupportingFeeOnTransferTokens(tok.address, amtLp2, minTok, minEth, wallet.account, deadline());
            }
          } else {
            tx = await router.removeLiquidity(t0.address, t1.address, amtLp2, min0, min1, wallet.account, deadline());
          }
          btn.innerHTML = '<span class="spinner"></span> Removing…';
          const receipt = await tx.wait();
          toast("Liquidity removed.", "success", receipt.transactionHash);
          location.hash = "#/liquidity";
        } catch (e) { toast(friendlyError(e), "error"); draw(); }
      };
    }
    draw();
  } catch (e) {
    const body = $("#rm-body");
    if (body) body.innerHTML = '<div class="error-box">Could not load pool: ' + esc(friendlyError(e)) + "</div>";
  }
}
function pageFind() {
  let a = NATIVE, b = tokenByAddress(QUSDT);
  const app = $("#app");
  function draw(result) {
    app.innerHTML = '<div class="swap-wrap"><p><a href="#/liquidity">← ' + t("back") + '</a></p><div class="card">' +
      "<h2>" + t("importPool") + "</h2><p class=\"muted small\">" + t("selectTwo") + "</p>" +
      '<div class="currency-box"><div class="currency-top"><button class="token-select" id="find-a">' + tokenIcon(a) + esc(a.symbol) + " ▾</button></div></div>" +
      '<div class="swap-arrow"><button disabled>+</button></div>' +
      '<div class="currency-box"><div class="currency-top"><button class="token-select" id="find-b">' + tokenIcon(b) + esc(b.symbol) + " ▾</button></div></div>" +
      '<div id="find-result" style="margin-top:16px">' + (result || "") + "</div></div></div>";
    $("#find-a").onclick = () => openTokenSelect(t => { a = t; draw(); check(); }, b.address);
    $("#find-b").onclick = () => openTokenSelect(t => { b = t; draw(); check(); }, a.address);
  }
  async function check() {
    const box = $("#find-result"); if (!box) return;
    box.innerHTML = '<p class="muted center"><span class="spinner"></span> Searching…</p>';
    try {
      const pair = await getPairAddr(wrapAddr(a), wrapAddr(b));
      if (!pair) {
        box.innerHTML = '<div class="warn-box">' + t("noPool") + '</div>' +
          '<a class="btn btn-primary btn-block" style="display:block;text-align:center" href="#/add/' + esc(a.address) + "/" + esc(b.address) + '">' + t("createPool") + '</a>';
        return;
      }
      const pr = await pairReserves(pair);
      const aIs0 = pr.token0.toLowerCase() === wrapAddr(a).toLowerCase();
      box.innerHTML = '<div class="position-row"><div><strong>' + esc(a.symbol) + " / " + esc(b.symbol) + "</strong>" +
        '<div class="muted small">Reserves: ' + fmtUnits(aIs0 ? pr.reserve0 : pr.reserve1, a.decimals) + " " + esc(a.symbol) +
        " · " + fmtUnits(aIs0 ? pr.reserve1 : pr.reserve0, b.decimals) + " " + esc(b.symbol) + "</div></div>" +
        '<span><a class="btn btn-sm" href="#/add/' + esc(a.address) + "/" + esc(b.address) + '">Add</a> ' +
        '<a class="btn btn-sm btn-secondary" href="#/remove/' + esc(pair) + '">Remove</a></span></div>';
    } catch (e) {
      box.innerHTML = '<div class="error-box">' + esc(friendlyError(e)) + "</div>";
    }
  }
  draw(); check();
}

/* ---------- farms & pools ---------- */
async function loadFarms() {
  const chef = contract(CONTRACTS.masterChef, CHEF_ABI);
  const [len, totalAlloc, perBlock] = await Promise.all([
    rpcCall(() => chef.poolLength()), rpcCall(() => chef.totalAllocPoint()), rpcCall(() => chef.qswapPerBlock())]);
  const farms = [];
  await Promise.all(Array.from({ length: len.toNumber() }, (_, pid) => (async () => {
    try {
      const info = await rpcCall(() => chef.poolInfo(pid));
      const lpAddr = info[0];
      const pr = await pairReserves(lpAddr);
      const t0 = tokenByAddress(pr.token0) || { address: pr.token0, symbol: shortAddr(pr.token0), decimals: 18 };
      const t1 = tokenByAddress(pr.token1) || { address: pr.token1, symbol: shortAddr(pr.token1), decimals: 18 };
      const lp = contract(lpAddr, PAIR_ABI);
      const [totalLp, stakedLp] = await Promise.all([
        rpcCall(() => lp.totalSupply()),
        rpcCall(() => lp.balanceOf(CONTRACTS.masterChef))]);
      farms.push({ pid, lpAddr, t0, t1, alloc: info[1].toNumber(), pr, totalLp, stakedLp,
        depositFeeBp: info[4] ? info[4].toNumber() : 0 });
    } catch (e) { /* skip broken pool */ }
  })()));
  farms.sort((a, b) => a.pid - b.pid);
  return { farms, totalAlloc: totalAlloc.toNumber(), perBlock };
}
async function farmApr(farm, totalAlloc, perBlock) {
  const p = await refreshPrices();
  if (!p.qomUsd || !p.qswapUsd || farm.totalLp.isZero()) return null;
  // Match original frontend: liquidity = quote-token side x2.
  // Quote is qUSDT for the WQOM/qUSDT farm, WQOM for every other farm.
  const r0 = parseFloat(ethers.utils.formatUnits(farm.pr.reserve0, farm.t0.decimals));
  const r1 = parseFloat(ethers.utils.formatUnits(farm.pr.reserve1, farm.t1.decimals));
  const isWqom = t => t.address && t.address.toLowerCase() === WQOM.toLowerCase();
  const isQusdt = t => t.address && t.address.toLowerCase() === QUSDT.toLowerCase();
  let tvl = null;
  if ((isWqom(farm.t0) && isQusdt(farm.t1)) || (isQusdt(farm.t0) && isWqom(farm.t1))) {
    tvl = (isQusdt(farm.t0) ? r0 : r1) * 2;
  } else if (isWqom(farm.t0)) tvl = r0 * p.qomUsd * 2;
  else if (isWqom(farm.t1)) tvl = r1 * p.qomUsd * 2;
  if (!tvl) {
    const [p0, p1] = await Promise.all([tokenUsdPrice(farm.t0), tokenUsdPrice(farm.t1)]);
    if (p0 && p1) tvl = r0 * p0 + r1 * p1;
    else if (p0) tvl = r0 * p0 * 2;
    else if (p1) tvl = r1 * p1 * 2;
  }
  if (!tvl) return null;
  const stakedShare = parseFloat(ethers.utils.formatUnits(farm.stakedLp, 18)) / parseFloat(ethers.utils.formatUnits(farm.totalLp, 18));
  const stakedTvl = tvl * stakedShare;
  const blocksPerYear = 365 * 24 * 3600 / 5.4; // match original frontend blockInterval assumption (actual QL1 ~6.2s)
  const yearlyQswap = parseFloat(ethers.utils.formatUnits(perBlock, 18)) * (farm.alloc / totalAlloc) * blocksPerYear;
  const apr = stakedTvl > 0 ? (yearlyQswap * p.qswapUsd / stakedTvl) * 100 : null;
  return { apr, tvl, stakedTvl };
}
async function pageFarms() {
  const app = $("#app");
  app.innerHTML = '<h1 class="page-title">🌾 ' + t("farms") + '</h1><p class="page-sub">' + t("farmsSub") + '</p>' +
    '<div id="farm-list"><p class="muted center"><span class="spinner"></span> ' + t("loadingFarms") + '</p></div>';
  try {
    const { farms, totalAlloc, perBlock } = await loadFarms();
    const chef = contract(CONTRACTS.masterChef, CHEF_ABI);
    const cards = [];
    for (const f of farms) {
      const [aprInfo, pending, user, canHarvest, lpBal] = await Promise.all([
        farmApr(f, totalAlloc, perBlock).catch(() => null),
        wallet.account ? rpcCall(() => chef.pendingqswap(f.pid, wallet.account)).catch(() => null) : null,
        wallet.account ? rpcCall(() => chef.userInfo(f.pid, wallet.account)).catch(() => null) : null,
        wallet.account ? rpcCall(() => chef.canHarvest(f.pid, wallet.account)).catch(() => null) : null,
        wallet.account ? rpcCall(() => contract(f.lpAddr, PAIR_ABI).balanceOf(wallet.account)).catch(() => null) : null,
      ]);
      const staked = user ? user[0] : ethers.BigNumber.from(0);
      cards.push({ f, aprInfo, pending, staked, canHarvest, lpBal });
    }
    const list = $("#farm-list"); if (!list) return;
    list.innerHTML = '<div class="farm-grid">' + cards.map(({ f, aprInfo, pending, staked, canHarvest, lpBal }) =>
      '<div class="farm-card"><div class="farm-head"><div class="farm-title">' + tokenIcon(f.t0) + tokenIcon(f.t1) +
      esc(f.t0.symbol) + " / " + esc(f.t1.symbol) + "</div>" +
      '<a href="#/add/' + esc(f.t0.address) + "/" + esc(f.t1.address) + '">' + t("getLp") + '</a></div>' +
      '<div class="farm-stats">' +
      '<div class="stat"><div class="label">' + t("apr") + '</div><div class="value">' + (aprInfo && aprInfo.apr != null ? fmtNum(aprInfo.apr, 2) + "%" : "—") + "</div></div>" +
      '<div class="stat"><div class="label">' + t("tvl") + '</div><div class="value">' + (aprInfo ? fmtUsd(aprInfo.tvl) : "—") + "</div></div>" +
      '<div class="stat"><div class="label">' + t("stakedTvl") + '</div><div class="value">' + (aprInfo ? fmtUsd(aprInfo.stakedTvl) : "—") + "</div></div>" +
      '<div class="stat"><div class="label">' + t("depositFee") + '</div><div class="value">' + (f.depositFeeBp / 100) + "%</div></div></div>" +
      '<div class="farm-actions">' +
      '<div class="action-box"><div class="label">QSWAP ' + t("earned") + '</div><div class="amount">' + (pending ? fmtUnits(pending, 18) : "0") + "</div>" +
      '<button class="btn btn-primary" data-harvest="' + f.pid + '"' + (!pending || pending.isZero() || canHarvest === false ? " disabled" : "") + '">' + t("harvest") + '</button>' +
      (canHarvest === false && pending && !pending.isZero() ? '<div class="muted small" style="margin-top:8px">' + t("harvestWait") + '</div>' : "") + "</div>" +
      '<div class="action-box"><div class="label">' + esc(f.t0.symbol) + "-" + esc(f.t1.symbol) + ' ' + t("lpStaked") + '</div><div class="amount">' + fmtUnits(staked, 18) + "</div>" +
      (wallet.account
        ? '<button class="btn" data-unstake="' + f.pid + '"' + (staked.isZero() ? " disabled" : "") + ">−</button> " +
          '<button class="btn btn-secondary" data-stake="' + f.pid + '">' + t("stake") + '</button>' +
          '<div class="muted small" style="margin-top:8px">' + t("walletLp") + ': ' + (lpBal ? fmtUnits(lpBal, 18) : "—") + "</div>"
        : '<button class="btn btn-primary" data-connect="1">' + t("connect") + '</button>') +
      "</div></div></div>").join("") + "</div>" +
      '<p class="muted small" style="margin-top:16px">MasterChef: <a href="' + CHAIN.explorer + "/address/" + CONTRACTS.masterChef + '" target="_blank" rel="noopener">' + shortAddr(CONTRACTS.masterChef) +
      "</a> · Emission " + fmtUnits(perBlock, 18, 4) + " QSWAP/block · APR is an estimate from current prices and staked TVL.</p>";
    $$("[data-connect]").forEach(b => b.onclick = connectWallet);
    $$("[data-harvest]").forEach(b => b.onclick = () => farmTx(parseInt(b.dataset.harvest, 10), "harvest"));
    $$("[data-stake]").forEach(b => b.onclick = () => {
      const card = cards.find(c => c.f.pid === parseInt(b.dataset.stake, 10));
      openStakeModal(card, true);
    });
    $$("[data-unstake]").forEach(b => b.onclick = () => {
      const card = cards.find(c => c.f.pid === parseInt(b.dataset.unstake, 10));
      openStakeModal(card, false);
    });
  } catch (e) {
    const list = $("#farm-list");
    if (list) list.innerHTML = '<div class="error-box">Could not load farms: ' + esc(friendlyError(e)) + "</div>";
  }
}
function openStakeModal(card, isStake) {
  const { f, staked, lpBal } = card;
  const maxBal = isStake ? (lpBal || ethers.BigNumber.from(0)) : staked;
  openModal('<button class="icon-btn close" id="m-close">✕</button><h3>' + (isStake ? "Stake" : "Unstake") + " LP tokens</h3>" +
    '<div class="currency-box"><div class="currency-top"><span class="token-select">' + esc(f.t0.symbol) + "-" + esc(f.t1.symbol) + " LP</span>" +
    '<input class="currency-input" id="stake-amt" inputmode="decimal" placeholder="0.0"></div>' +
    '<div class="currency-bottom"><span></span><span>Balance: ' + fmtUnits(maxBal, 18) + '<button class="max-btn" id="stake-max">' + t("max") + '</button></span></div></div>' +
    '<div class="pct-row">' + [25, 50, 75, 100].map(v => '<button class="chip" data-pct="' + v + '">' + v + "%</button>").join("") + "</div>" +
    '<button class="btn btn-primary btn-block" id="stake-confirm">' + t("confirm") + '</button>');
  $("#m-close").onclick = closeModal;
  $("#stake-max").onclick = () => { $("#stake-amt").value = ethers.utils.formatUnits(maxBal, 18); };
  $$("[data-pct]").forEach(b => b.onclick = () => {
    $("#stake-amt").value = ethers.utils.formatUnits(maxBal.mul(parseInt(b.dataset.pct, 10)).div(100), 18);
  });
  $("#stake-confirm").onclick = async () => {
    const amt = parseAmount($("#stake-amt").value, 18);
    if (!amt || amt.isZero()) { toast(t("invalidAmount"), "error"); return; }
    if (amt.gt(maxBal)) { toast("Amount exceeds balance.", "error"); return; }
    closeModal();
    await farmTx(f.pid, isStake ? "stake" : "unstake", amt, f.lpAddr);
  };
}
async function farmTx(pid, kind, amount, lpAddr) {
  if (!requireWallet()) return;
  try {
    const chef = contract(CONTRACTS.masterChef, CHEF_ABI, wallet.signer);
    let tx;
    if (kind === "stake") {
      toast("Checking LP approval…");
      const lp = contract(lpAddr, PAIR_ABI, wallet.signer);
      const cur = await rpcCall(() => lp.allowance(wallet.account, CONTRACTS.masterChef));
      if (cur.lt(amount)) { const atx = await lp.approve(CONTRACTS.masterChef, amount); await atx.wait(); }
      toast("Confirm stake in wallet…");
      tx = await chef.deposit(pid, amount);
    } else if (kind === "unstake") {
      toast("Confirm unstake in wallet…");
      tx = await chef.withdraw(pid, amount);
    } else {
      toast("Confirm harvest in wallet…");
      tx = await chef.deposit(pid, 0);
    }
    const receipt = await tx.wait();
    toast(kind === "harvest" ? "Harvested QSWAP." : kind === "stake" ? "Staked." : "Unstaked.", "success", receipt.transactionHash);
    pageFarms();
  } catch (e) { toast(friendlyError(e), "error"); }
}
async function pagePools() {
  const app = $("#app");
  app.innerHTML = '<h1 class="page-title">🏊 ' + t("pools") + '</h1><p class="page-sub">' + t("poolsSub") + '</p><div id="pool-body">' +
    '<p class="muted center"><span class="spinner"></span> Loading…</p></div>';
  try {
    const p = await refreshPrices();
    const qswap = contract(QSWAP, ERC20_ABI);
    const supply = await rpcCall(() => qswap.totalSupply());
    const body = $("#pool-body"); if (!body) return;
    body.innerHTML =
      '<div class="card"><h3 style="margin-top:0">' + t("noPoolsTitle") + '</h3>' +
      '<p class="muted">' + t("noPoolsBody") + ' ' +
      '<a href="#/farms">' + t("farms") + '</a></p>' +
      '<div class="farm-stats">' +
      '<div class="stat"><div class="label">' + t("qswapPrice") + '</div><div class="value">' + fmtUsd(p.qswapUsd) + "</div></div>" +
      '<div class="stat"><div class="label">' + t("qswapSupply") + '</div><div class="value">' + fmtUnits(supply, 18, 0) + "</div></div>" +
      '<div class="stat"><div class="label">' + t("marketCap") + '</div><div class="value">' +
      (p.qswapUsd ? fmtUsd(p.qswapUsd * parseFloat(ethers.utils.formatUnits(supply, 18))) : "—") + "</div></div></div>" +
      '<a class="btn btn-primary" href="#/farms">' + t("goFarms") + '</a></div>';
  } catch (e) {
    const body = $("#pool-body");
    if (body) body.innerHTML = '<div class="error-box">' + esc(friendlyError(e)) + "</div>";
  }
}

/* ---------- home & info ---------- */
async function pageHome() {
  const app = $("#app");
  app.innerHTML =
    '<div class="hero"><h1>' + t("heroTitle1") + '<br><span class="grad">' + t("heroTitle2") + "</span></h1>" +
    "<p>" + t("heroSub") + "</p>" +
    '<a class="btn btn-primary" href="#/swap" style="padding:16px 32px;font-size:18px">' + t("tradeNow") + '</a> ' +
    '<a class="btn" href="#/farms" style="padding:16px 32px;font-size:18px">' + t("earnNow") + '</a></div>' +
    '<div class="stat-cards" id="home-stats"><div class="card"><div class="stat"><div class="label">' + t("loading") + '</div><div class="value"><span class="spinner"></span></div></div></div></div>' +
    '<div class="feature-grid">' +
    '<div class="card"><h3>' + t("swap") + '</h3><p class="muted">' + t("swapCard") + '</p><a href="#/swap">' + t("swap") + ' →</a></div>' +
    '<div class="card"><h3>' + t("farms") + '</h3><p class="muted">' + t("farmsCard") + '</p><a href="#/farms">' + t("checkFarms") + ' →</a></div>' +
    '<div class="card"><h3>' + t("airdrop") + '</h3><p class="muted">' + t("airdropCard") + '</p><a href="#/airdrop">' + t("claim") + ' →</a></div>' +
    '<div class="card"><h3>' + t("info") + '</h3><p class="muted">' + t("infoCard") + '</p><a href="#/info">' + t("explore") + ' →</a></div></div>';
  try {
    const [p, pairsLen, chef] = await Promise.all([
      refreshPrices(),
      rpcCall(() => contract(CONTRACTS.factory, FACTORY_ABI).allPairsLength()),
      loadFarms().catch(() => null),
    ]);
    const el = $("#home-stats"); if (!el) return;
    let farmTvl = null;
    if (chef) {
      const infos = await Promise.all(chef.farms.map(f => farmApr(f, chef.totalAlloc, chef.perBlock).catch(() => null)));
      farmTvl = infos.reduce((sum, i) => sum + (i && i.stakedTvl ? i.stakedTvl : 0), 0);
    }
    el.innerHTML =
      '<div class="card"><div class="stat"><div class="label">' + t("qomPrice") + '</div><div class="value">' + fmtUsd(p.qomUsdInfinite || p.qomUsd) + "</div></div></div>" +
      '<div class="card"><div class="stat"><div class="label">' + t("qswapPrice") + '</div><div class="value">' + fmtUsd(p.qswapUsd) + "</div></div></div>" +
      '<div class="card"><div class="stat"><div class="label">' + t("tradingPairs") + '</div><div class="value">' + pairsLen.toString() + "</div></div></div>" +
      '<div class="card"><div class="stat"><div class="label">' + t("farmStakedTvl") + '</div><div class="value">' + (farmTvl != null ? fmtUsd(farmTvl) : "—") + "</div></div></div>";
  } catch (e) {
    const el = $("#home-stats");
    if (el) el.innerHTML = '<div class="error-box">Could not load stats: ' + esc(friendlyError(e)) + "</div>";
  }
}
async function pageInfo() {
  const app = $("#app");
  app.innerHTML = '<h1 class="page-title">📊 ' + t("info") + '</h1><p class="page-sub">' + t("infoSub") + '</p>' +
    '<div class="tabs"><a href="#/info" class="active">' + t("pools") + '</a><a href="#/info/tokens">' + t("token") + '</a></div>' +
    '<div id="info-body"><p class="muted center"><span class="spinner"></span> Loading pools from chain…</p></div>';
  try {
    const pairs = await knownPairs();
    const rows = [];
    await Promise.all(pairs.map(async ({ pair, a, b }) => {
      try {
        const pr = await pairReserves(pair);
        const [p0, p1] = await Promise.all([tokenUsdPrice(tokenByAddress(pr.token0) || a), tokenUsdPrice(tokenByAddress(pr.token1) || b)]);
        const t0 = tokenByAddress(pr.token0), t1 = tokenByAddress(pr.token1);
        const r0 = parseFloat(ethers.utils.formatUnits(pr.reserve0, t0 ? t0.decimals : 18));
        const r1 = parseFloat(ethers.utils.formatUnits(pr.reserve1, t1 ? t1.decimals : 18));
        let tvl = null;
        if (p0 && p1) tvl = r0 * p0 + r1 * p1;
        else if (p0) tvl = r0 * p0 * 2;
        else if (p1) tvl = r1 * p1 * 2;
        rows.push({ pair, a, b, tvl, r0, r1, t0, t1 });
      } catch (e) {}
    }));
    rows.sort((x, y) => (y.tvl || 0) - (x.tvl || 0));
    const body = $("#info-body"); if (!body) return;
    body.innerHTML = '<div class="table-wrap"><table><thead><tr><th>' + t("pool") + '</th><th>' + t("tvl") + '</th><th>' + t("reserve") + '</th><th>' + t("reserve") + '</th><th></th></tr></thead><tbody>' +
      rows.map(r => "<tr><td><strong>" + esc(r.a.symbol) + " / " + esc(r.b.symbol) + '</strong> <span class="muted small">' + shortAddr(r.pair) + "</span></td>" +
        "<td>" + fmtUsd(r.tvl) + "</td>" +
        "<td>" + fmtNum(r.r0) + " " + esc(r.t0 ? r.t0.symbol : "") + "</td>" +
        "<td>" + fmtNum(r.r1) + " " + esc(r.t1 ? r.t1.symbol : "") + "</td>" +
        '<td><a href="#/swap">Trade</a> · <a href="#/add/' + esc(r.a.address) + "/" + esc(r.b.address) + '">Add</a></td></tr>').join("") +
      "</tbody></table></div>" +
      '<p class="muted small" style="margin-top:12px">Showing pools among listed tokens. Factory holds 645 pairs in total; use Import Pool to find others.</p>';
  } catch (e) {
    const body = $("#info-body");
    if (body) body.innerHTML = '<div class="error-box">' + esc(friendlyError(e)) + "</div>";
  }
}
async function pageInfoTokens() {
  const app = $("#app");
  app.innerHTML = '<h1 class="page-title">📊 ' + t("info") + '</h1><p class="page-sub">' + t("infoSub") + '</p>' +
    '<div class="tabs"><a href="#/info">' + t("pools") + '</a><a href="#/info/tokens" class="active">' + t("token") + '</a></div>' +
    '<div id="info-body"><p class="muted center"><span class="spinner"></span> Loading token prices…</p></div>';
  try {
    const toks = allTokens().filter(t => !t.native);
    const rows = await Promise.all(toks.map(async t => {
      const [price, supply] = await Promise.all([
        tokenUsdPrice(t).catch(() => null),
        rpcCall(() => contract(t.address, ERC20_ABI).totalSupply()).catch(() => null),
      ]);
      const supplyNum = supply ? parseFloat(ethers.utils.formatUnits(supply, t.decimals)) : null;
      return { t, price, supplyNum, mcap: price && supplyNum ? price * supplyNum : null };
    }));
    rows.sort((x, y) => (y.mcap || 0) - (x.mcap || 0));
    const body = $("#info-body"); if (!body) return;
    body.innerHTML = '<div class="table-wrap"><table><thead><tr><th>' + t("token") + '</th><th>' + t("price") + '</th><th>' + t("totalSupply") + '</th><th>' + t("marketCap") + '</th><th></th></tr></thead><tbody>' +
      rows.map(r => "<tr><td>" + tokenIcon(r.t) + " <strong>" + esc(r.t.symbol) + '</strong> <span class="muted small">' + esc(r.t.name) + "</span></td>" +
        "<td>" + fmtUsd(r.price) + "</td><td>" + (r.supplyNum != null ? fmtNum(r.supplyNum, 0) : "—") + "</td>" +
        "<td>" + fmtUsd(r.mcap) + '</td><td><a href="' + CHAIN.explorer + "/address/" + esc(r.t.address) + '" target="_blank" rel="noopener">Explorer</a></td></tr>').join("") +
      "</tbody></table></div>" +
      '<p class="muted small" style="margin-top:12px">' + t("priceNote") + '</p>';
  } catch (e) {
    const body = $("#info-body");
    if (body) body.innerHTML = '<div class="error-box">' + esc(friendlyError(e)) + "</div>";
  }
}

/* ---------- airdrop & legacy pages ---------- */
async function pageAirdrop() {
  const app = $("#app");
  app.innerHTML = '<div class="swap-wrap"><div class="card center"><h2>🪂 ' + t("airdrop") + '</h2>' +
    '<p class="muted">' + t("checkStatus") + '</p>' +
    '<input class="search-input" id="air-addr" placeholder="0x… wallet address" value="' + esc(wallet.account || "") + '">' +
    '<div id="air-result" style="margin-top:16px"></div>' +
    '<button class="btn btn-primary btn-block" id="air-check" style="margin-top:16px">' + t("checkEligibility") + '</button></div></div>';
  async function check() {
    const addr = $("#air-addr").value.trim();
    const box = $("#air-result");
    if (!ethers.utils.isAddress(addr)) { box.innerHTML = '<div class="error-box">' + t("invalidAddress") + '</div>'; return; }
    box.innerHTML = '<p class="muted"><span class="spinner"></span> Checking…</p>';
    try {
      const c = contract(CONTRACTS.airdrop, AIRDROP_ABI);
      const [eligible, claimed, tokenAddr] = await Promise.all([
        rpcCall(() => c.eligible(addr)), rpcCall(() => c.hasClaimed(addr)), rpcCall(() => c.token())]);
      const tok = tokenByAddress(tokenAddr);
      const sym = tok ? tok.symbol : shortAddr(tokenAddr);
      if (eligible.isZero()) {
        box.innerHTML = '<p>' + t("notEligible") + '</p>';
      } else if (claimed) {
        box.innerHTML = '<p>Already claimed: <strong>' + fmtUnits(eligible, tok ? tok.decimals : 18) + " " + esc(sym) + "</strong></p>";
      } else {
        box.innerHTML = '<p>You can claim your airdrop: <strong>' + fmtUnits(eligible, tok ? tok.decimals : 18) + " " + esc(sym) + "</strong></p>" +
          '<button class="btn btn-secondary btn-block" id="air-claim">' + t("claim") + '</button>';
        $("#air-claim").onclick = async () => {
          if (!requireWallet()) return;
          if (wallet.account.toLowerCase() !== addr.toLowerCase()) {
            toast("Connect the eligible wallet to claim.", "error"); return;
          }
          try {
            const tx = await contract(CONTRACTS.airdrop, AIRDROP_ABI, wallet.signer).claimTokens();
            const receipt = await tx.wait();
            toast("Airdrop claimed.", "success", receipt.transactionHash);
            check();
          } catch (e) { toast(friendlyError(e), "error"); }
        };
      }
    } catch (e) {
      box.innerHTML = '<div class="error-box">Could not check eligibility: ' + esc(friendlyError(e)) + "</div>";
    }
  }
  $("#air-check").onclick = check;
  if (wallet.account) check();
}
function deadPage(title, bodyHtml) {
  $("#app").innerHTML = '<div class="swap-wrap"><div class="card"><h2>' + esc(title) + "</h2>" + bodyHtml +
    '<p style="margin-top:20px"><a class="btn btn-primary" href="#/swap">' + t("goSwap") + '</a></p></div></div>';
}
function pageBridge() {
  deadPage(t("bridge"),
    '<div class="warn-box">' + t("bridgeBody") + ' ' +
    "</div>" +
    '<p class="muted">' + t("bridgeBody2") + '</p>');
}
async function loadLocks() {
  const c = contract(CONTRACTS.locker, LOCKER_ABI);
  const count = (await rpcCall(() => c.depositsCount())).toNumber();
  const results = await Promise.all(Array.from({ length: count }, (_, i) =>
    rpcCall(() => c.lockedToken(i)).then(l => ({ i, l })).catch(() => null)));
  const locks = [];
  for (const r of results) {
    if (!r || r.l[0] === ethers.constants.AddressZero) continue;
    locks.push({ id: r.i, token: r.l[0], withdrawer: r.l[1], amount: r.l[2], unlock: r.l[3].toNumber(), withdrawn: r.l[4] });
  }
  return locks.reverse();
}
async function lockTokenMeta(addr) {
  const known = tokenByAddress(addr);
  if (known) return known;
  try {
    const c = contract(addr, PAIR_ABI);
    const [t0, t1] = await Promise.all([c.token0(), c.token1()]);
    const a = tokenByAddress(t0), b = tokenByAddress(t1);
    if (a && b) return { address: addr, symbol: a.symbol + "-" + b.symbol + " LP", name: "LP token", decimals: 18 };
  } catch (e) {}
  try {
    const c = contract(addr, ERC20_ABI);
    const [sym, dec] = await Promise.all([c.symbol(), c.decimals()]);
    return { address: addr, symbol: String(sym).slice(0, 16), name: "", decimals: Number(dec) };
  } catch (e) {
    return { address: addr, symbol: shortAddr(addr), name: "", decimals: 18 };
  }
}
async function pageLocks() {
  const app = $("#app");
  app.innerHTML = '<h1 class="page-title">🔒 ' + t("locks") + '</h1><p class="page-sub">' + t("lockerSub") + '</p>' +
    '<div class="tabs"><a href="#/locks" class="active">' + t("allLocks") + '</a><a href="#/locks/mine">' + t("myLocks") + '</a><a href="#/locks/create">' + t("createLock") + '</a></div>' +
    '<input class="search-input" id="lock-search" placeholder="' + t("searchLock") + '" style="max-width:560px;margin-bottom:16px">' +
    '<div id="lock-list"><p class="muted center"><span class="spinner"></span> ' + t("loadingLocks") + '</p></div>';
  try {
    const locks = await loadLocks();
    const metas = {};
    await Promise.all([...new Set(locks.map(l => l.token.toLowerCase()))].map(async a => {
      metas[a] = await lockTokenMeta(a);
    }));
    function draw(filter) {
      const box = $("#lock-list"); if (!box) return;
      const f = (filter || "").trim().toLowerCase();
      const now = Math.floor(Date.now() / 1000);
      const rows = locks.filter(l => !f || l.token.toLowerCase().includes(f) || l.withdrawer.toLowerCase().includes(f) ||
        (metas[l.token.toLowerCase()] && metas[l.token.toLowerCase()].symbol.toLowerCase().includes(f)));
      if (!rows.length) { box.innerHTML = '<p class="muted center">' + t("noLocks") + '</p>'; return; }
      box.innerHTML = '<div class="table-wrap"><table><thead><tr><th>#</th><th>' + t("token") + '</th><th>' + t("amount") + '</th><th>' + t("withdrawer") + '</th><th>' + t("unlockDate") + '</th><th>' + t("status") + '</th><th></th></tr></thead><tbody>' +
        rows.map(l => {
          const meta = metas[l.token.toLowerCase()];
          const status = l.withdrawn ? '<span class="badge grey">' + t("withdrawn") + '</span>'
            : l.unlock <= now ? '<span class="badge">' + t("unlocked") + '</span>' : '<span class="badge grey">' + t("locked") + '</span>';
          const mine = wallet.account && l.withdrawer.toLowerCase() === wallet.account.toLowerCase();
          return "<tr><td>" + l.id + "</td><td><strong>" + esc(meta.symbol) + '</strong> <span class="muted small">' + shortAddr(l.token) + "</span></td>" +
            "<td>" + fmtUnits(l.amount, meta.decimals) + "</td>" +
            '<td><a href="' + CHAIN.explorer + "/address/" + esc(l.withdrawer) + '" target="_blank" rel="noopener">' + shortAddr(l.withdrawer) + "</a>" + (mine ? " (you)" : "") + "</td>" +
            "<td>" + new Date(l.unlock * 1000).toLocaleString() + "</td><td>" + status + "</td>" +
            "<td>" + (mine && !l.withdrawn && l.unlock <= now
              ? '<button class="btn btn-sm btn-primary" data-withdraw="' + l.id + '">' + t("withdraw") + '</button>' : "") + "</td></tr>";
        }).join("") + "</tbody></table></div>" +
        '<p class="muted small" style="margin-top:12px">Locker: <a href="' + CHAIN.explorer + "/address/" + CONTRACTS.locker + '" target="_blank" rel="noopener">' + shortAddr(CONTRACTS.locker) + "</a> · " + locks.length + " locks</p>";
      $$("[data-withdraw]").forEach(b => b.onclick = () => withdrawLock(parseInt(b.dataset.withdraw, 10)));
    }
    draw("");
    $("#lock-search").addEventListener("input", e => draw(e.target.value));
  } catch (e) {
    const box = $("#lock-list");
    if (box) box.innerHTML = '<div class="error-box">Could not load locks: ' + esc(friendlyError(e)) + "</div>";
  }
}
async function withdrawLock(id) {
  if (!requireWallet()) return;
  try {
    toast("Confirm withdraw in wallet…");
    const tx = await contract(CONTRACTS.locker, LOCKER_ABI, wallet.signer).withdrawTokens(id);
    const receipt = await tx.wait();
    toast("Lock withdrawn.", "success", receipt.transactionHash);
    render();
  } catch (e) { toast(friendlyError(e), "error"); }
}
async function pageLocksMine() {
  const app = $("#app");
  app.innerHTML = '<h1 class="page-title">🔒 ' + t("locks") + '</h1><p class="page-sub">' + t("lockerSub") + '</p>' +
    '<div class="tabs"><a href="#/locks">' + t("allLocks") + '</a><a href="#/locks/mine" class="active">' + t("myLocks") + '</a><a href="#/locks/create">' + t("createLock") + '</a></div>' +
    '<div id="lock-list">' + (wallet.account
      ? '<p class="muted center"><span class="spinner"></span> Loading your locks…</p>'
      : '<p class="muted center">' + t("connectLocks") + '</p><p class="center"><button class="btn btn-primary" id="lock-connect">Connect Wallet</button></p>') + "</div>";
  const cb = $("#lock-connect"); if (cb) cb.onclick = connectWallet;
  if (!wallet.account) return;
  try {
    const c = contract(CONTRACTS.locker, LOCKER_ABI);
    const ids = await rpcCall(() => c.getDepositsByWithdrawer(wallet.account));
    const locks = await Promise.all(ids.map(async id => {
      const l = await rpcCall(() => c.lockedToken(id));
      return { id: id.toNumber(), token: l[0], withdrawer: l[1], amount: l[2], unlock: l[3].toNumber(), withdrawn: l[4] };
    }));
    const metas = {};
    await Promise.all([...new Set(locks.map(l => l.token.toLowerCase()))].map(async a => { metas[a] = await lockTokenMeta(a); }));
    const box = $("#lock-list"); if (!box) return;
    if (!locks.length) { box.innerHTML = '<p class="muted center">' + t("noMyLocks") + '</p>'; return; }
    const now = Math.floor(Date.now() / 1000);
    box.innerHTML = locks.reverse().map(l => {
      const meta = metas[l.token.toLowerCase()];
      return '<div class="position-row"><div><strong>#' + l.id + " · " + esc(meta.symbol) + "</strong>" +
        '<div class="muted small">Amount ' + fmtUnits(l.amount, meta.decimals) + " · Unlock " + new Date(l.unlock * 1000).toLocaleString() +
        " · " + (l.withdrawn ? "Withdrawn" : l.unlock <= now ? "Unlocked" : "Locked") + "</div></div>" +
        (!l.withdrawn && l.unlock <= now ? '<button class="btn btn-primary" data-withdraw="' + l.id + '">' + t("withdraw") + '</button>' : "") + "</div>";
    }).join("");
    $$("[data-withdraw]").forEach(b => b.onclick = () => withdrawLock(parseInt(b.dataset.withdraw, 10)));
  } catch (e) {
    const box = $("#lock-list");
    if (box) box.innerHTML = '<div class="error-box">' + esc(friendlyError(e)) + "</div>";
  }
}
async function pageLockCreate() {
  const app = $("#app");
  let token = tokenByAddress(QSWAP);
  app.innerHTML = '<div class="swap-wrap"><div class="tabs"><a href="#/locks">' + t("allLocks") + '</a><a href="#/locks/mine">' + t("myLocks") + '</a><a href="#/locks/create" class="active">' + t("createLock") + '</a></div>' +
    '<div class="card"><h2 style="margin-top:0">' + t("createLock") + '</h2>' +
    '<p class="muted small">' + t("lockerNote") + '</p>' +
    '<div id="lock-form"></div></div></div>';
  let fee = null, balance = null;
  function draw() {
    const form = $("#lock-form"); if (!form) return;
    form.innerHTML =
      currencyBox("lock", token, form.dataset.amt || "", balance != null ? fmtUnits(balance, token.decimals, 6) : null) +
      '<div class="setting-row"><span>' + t("withdrawer") + '</span></div>' +
      '<input class="search-input" id="lock-withdrawer" placeholder="0x… (defaults to your wallet)" value="' + esc(form.dataset.withdrawer || "") + '">' +
      '<div class="setting-row"><span>' + t("unlockDate") + '</span><input type="datetime-local" id="lock-date" style="width:auto" value="' + esc(form.dataset.date || "") + '"></div>' +
      '<div class="swap-details"><div class="row"><span>' + t("lockFee") + '</span><span>' + (fee != null ? fmtUnits(fee, 18, 0) + " QOM" : "—") + "</span></div></div>" +
      '<div id="lock-msg"></div>' +
      '<button class="btn btn-primary btn-block" id="lock-btn">' + (wallet.account ? t("lock") : t("connect")) + "</button>";
    $("#lock-token").onclick = () => openTokenSelect(t => {
      if (t.native) { toast("Native QOM cannot be locked directly — wrap it to WQOM first (Swap QOM → WQOM).", "error"); return; }
      token = t; balance = null; draw(); loadBalance();
    });
    $("#lock-amount").addEventListener("input", e => { form.dataset.amt = e.target.value; });
    const mx = $("#lock-max");
    if (mx) mx.onclick = () => { if (balance) { form.dataset.amt = ethers.utils.formatUnits(balance, token.decimals); $("#lock-amount").value = form.dataset.amt; } };
    $("#lock-withdrawer").addEventListener("input", e => { form.dataset.withdrawer = e.target.value; });
    $("#lock-date").addEventListener("input", e => { form.dataset.date = e.target.value; });
    $("#lock-btn").onclick = submit;
  }
  async function loadBalance() {
    if (!wallet.account) return;
    try { balance = await tokenBalance(token, wallet.account); draw(); } catch (e) {}
  }
  async function submit() {
    if (!wallet.account) return connectWallet();
    if (!requireWallet()) return;
    const form = $("#lock-form");
    const amt = parseAmount(form.dataset.amt || "", token.decimals);
    const withdrawer = (form.dataset.withdrawer || "").trim() || wallet.account;
    const unlockTs = form.dataset.date ? Math.floor(new Date(form.dataset.date).getTime() / 1000) : 0;
    const msg = $("#lock-msg");
    if (!amt || amt.isZero()) { msg.innerHTML = '<div class="error-box">' + t("invalidAmount") + '</div>'; return; }
    if (balance && amt.gt(balance)) { msg.innerHTML = '<div class="error-box">Amount exceeds your ' + esc(token.symbol) + " balance.</div>"; return; }
    if (!ethers.utils.isAddress(withdrawer)) { msg.innerHTML = '<div class="error-box">' + t("invalidWithdrawer") + '</div>'; return; }
    if (!unlockTs || unlockTs <= Math.floor(Date.now() / 1000)) { msg.innerHTML = '<div class="error-box">' + t("futureDate") + '</div>'; return; }
    const btn = $("#lock-btn"); btn.disabled = true;
    try {
      if (fee == null) fee = await rpcCall(() => contract(CONTRACTS.locker, LOCKER_ABI).lockFee());
      btn.innerHTML = '<span class="spinner"></span> Checking approval…';
      await ensureAllowance(token, CONTRACTS.locker, amt);
      btn.innerHTML = '<span class="spinner"></span> Confirm lock in wallet…';
      const tx = await contract(CONTRACTS.locker, LOCKER_ABI, wallet.signer)
        .lockTokens(token.address, withdrawer, amt, unlockTs, { value: fee });
      btn.innerHTML = '<span class="spinner"></span> Locking…';
      const receipt = await tx.wait();
      toast("Tokens locked until " + new Date(unlockTs * 1000).toLocaleString() + ".", "success", receipt.transactionHash);
      location.hash = "#/locks/mine";
    } catch (e) {
      toast(friendlyError(e), "error");
      btn.disabled = false; btn.textContent = "Lock";
    }
  }
  draw();
  try { fee = await rpcCall(() => contract(CONTRACTS.locker, LOCKER_ABI).lockFee()); draw(); } catch (e) {}
  loadBalance();
}
function pageLaunchpad() {
  deadPage(t("launchpad"),
    '<div class="warn-box">' + t("launchpadBody") + '</div>' +
    '');
}
function pageCreateToken() {
  deadPage(t("createToken"),
    '<div class="warn-box">' + t("createTokenBody") + '</div>' +
    '<p class="muted">' +
    "</p>");
}
function pageAuctions() {
  deadPage(t("auctions"),
    '<div class="warn-box">' + t("auctionsBody") + '</div>' +
    '<p class="muted">' + t("auctionsBody2") + ' <a href="#/farms">' + t("farms") + '</a>.</p>');
}

/* ---------- router ---------- */
function render() {
  const hash = location.hash.replace(/^#/, "") || "/";
  const parts = hash.split("/").filter(Boolean);
  const page = parts[0] || "";
  $$(".mobile-nav a").forEach(a => a.classList.toggle("active", a.dataset.page === (page || "home")));
  window.scrollTo(0, 0);
  if (page === "") pageHome();
  else if (page === "swap") pageSwap();
  else if (page === "liquidity") pageLiquidity();
  else if (page === "add") pageAdd(parts.slice(1));
  else if (page === "remove") pageRemove(parts.slice(1));
  else if (page === "find") pageFind();
  else if (page === "farms") pageFarms();
  else if (page === "pools") pagePools();
  else if (page === "info" && parts[1] === "tokens") pageInfoTokens();
  else if (page === "info") pageInfo();
  else if (page === "airdrop") pageAirdrop();
  else if (page === "bridge") pageBridge();
  else if (page === "locks" && parts[1] === "mine") pageLocksMine();
  else if (page === "locks" && parts[1] === "create") pageLockCreate();
  else if (page === "locks") pageLocks();
  else if (page === "launchpad") pageLaunchpad();
  else if (page === "create-token") pageCreateToken();
  else if (page === "auctions") pageAuctions();
  else pageHome();
}
const mobileNav = document.createElement("nav");
mobileNav.className = "mobile-nav";
function drawMobileNav() {
  mobileNav.innerHTML = [
    ["home", "#/", "🏠", t("home")], ["swap", "#/swap", "⇄", t("trade")], ["farms", "#/farms", "🌾", t("earn")],
    ["locks", "#/locks", "🔒", t("locks")], ["info", "#/info", "📊", t("info")],
  ].map(([p, h, icon, label]) => '<a href="' + h + '" data-page="' + p + '"><span class="mnav-icon">' + icon + "</span>" + esc(label) + "</a>").join("");
}
drawMobileNav();
document.body.appendChild(mobileNav);
window.addEventListener("hashchange", render);
const langSel = $("#lang-select");
if (langSel) langSel.addEventListener("change", () => {
  lang = langSel.value;
  localStorage.setItem("qomswap-lang", lang);
  applyI18nStatic(); drawMobileNav(); updateConnectBtn(); render();
});
applyI18nStatic();
updateConnectBtn();
refreshPrices();
render();
