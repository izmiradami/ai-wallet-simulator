import { useEffect, useMemo, useRef, useState } from 'react'

/* ── CHAIN CONFIG ────────────────────────────── */
const CHAINS = {
  ethereum: {
    label: 'Ethereum',
    unit: 'ETH',
    vaultName: 'Ethereum Vault',
    walletAddress: '0x3fA8B6F42d5e91a3bC20D44fE8f1c99e2aA7d9b3',
    baseBalance: 4.812,
    safeBuffer: 0.5,
    priceUSD: 3421.88,
    icon: '⟠',
    color1: '#ffd000',
    color2: '#ffaa00',
  },
  solana: {
    label: 'Solana',
    unit: 'SOL',
    vaultName: 'Solana Vault',
    walletAddress: '9xQeWvG816bUx9EPjQ8A1nK4m3jR5s7T2zL9kP4rN1',
    baseBalance: 248.42,
    safeBuffer: 25,
    priceUSD: 148.32,
    icon: '◎',
    color1: '#ffe033',
    color2: '#c8f000',
  },
  bnb: {
    label: 'BNB Chain',
    unit: 'BNB',
    vaultName: 'BNB Vault',
    walletAddress: '0xBa5e7F1A3d92cC41fDb98E4427Cf22E87b1c34a9',
    baseBalance: 18.73,
    safeBuffer: 2,
    priceUSD: 601.44,
    icon: '⬡',
    color1: '#f0b90b',
    color2: '#ffd84d',
  },
  arbitrum: {
    label: 'Arbitrum',
    unit: 'ETH',
    vaultName: 'Arbitrum Vault',
    walletAddress: '0xAb12Cd34Ef56Gh78Ij90Kl12Mn34Op56Qr78St90',
    baseBalance: 6.221,
    safeBuffer: 0.5,
    priceUSD: 3421.88,
    icon: '🔵',
    color1: '#ffc200',
    color2: '#ffdd66',
  },
  base: {
    label: 'Base',
    unit: 'ETH',
    vaultName: 'Base Vault',
    walletAddress: '0xBaSe9F1A3d92cC41fDb98E4427Cf22E87b1c34a9',
    baseBalance: 12.05,
    safeBuffer: 1.2,
    priceUSD: 3421.88,
    icon: '🔷',
    color1: '#ffb700',
    color2: '#ffd055',
  },
  avalanche: {
    label: 'Avalanche',
    unit: 'AVAX',
    vaultName: 'Avalanche Vault',
    walletAddress: 'X-avax1gfpj30csekhwmf4mqkncelus5zl2ztqzvv7gy',
    baseBalance: 312.5,
    safeBuffer: 30,
    priceUSD: 38.92,
    icon: '🔺',
    color1: '#ff8800',
    color2: '#ffbb00',
  },
  polygon: {
    label: 'Polygon',
    unit: 'POL',
    vaultName: 'Polygon Vault',
    walletAddress: '0xPoLy8F1A3d92cC41fDb98E4427Cf22E87b1c34a9',
    baseBalance: 8420.0,
    safeBuffer: 500,
    priceUSD: 0.512,
    icon: '⬟',
    color1: '#ffe000',
    color2: '#ffaa00',
  },
}

/* ── PRODUCTS ────────────────────────────────── */
const PRODUCTS = {
  ethereum: [
    { id: 'e1', name: 'CryptoKitty #1182',  category: 'NFT',    price: 0.18, trust: 'trusted', vendor: 'CryptoKitties', description: 'Gen-4 kitty, fancy trait: Emerald.' },
    { id: 'e2', name: 'ENS Renewal 1yr',    category: 'Domain', price: 0.05, trust: 'trusted', vendor: 'ENS Protocol',  description: 'Renew yourname.eth for 12 months.' },
    { id: 'e3', name: 'PEPE Bundle 100k',   category: 'Token',  price: 0.42, trust: 'new',     vendor: 'PepeSwap',     description: 'Bundle via new DEX aggregator.' },
  ],
  solana: [
    { id: 's1', name: 'Pixel Monkey #4291', category: 'NFT',   price: 8.5,  trust: 'trusted', vendor: 'MonkeyDAO',    description: 'Rare tier — 1 of 888. Verified collection.' },
    { id: 's2', name: 'Pro Subscription',   category: 'SaaS',  price: 2.0,  trust: 'trusted', vendor: 'SolanaTools', description: '30-day premium analytics access.' },
    { id: 's3', name: 'BONK Token Pack',    category: 'Token', price: 15.0, trust: 'review',  vendor: 'BonkMarket',  description: '50,000 BONK at current floor price.' },
  ],
  bnb: [
    { id: 'b1', name: 'PancakeSwap LP',     category: 'DeFi',  price: 1.8,  trust: 'trusted', vendor: 'PancakeSwap', description: 'BNB-CAKE liquidity position.' },
    { id: 'b2', name: 'BakeryNFT #992',     category: 'NFT',   price: 0.9,  trust: 'trusted', vendor: 'BakerySwap',  description: 'Limited edition bakery collectible.' },
    { id: 'b3', name: 'SafeMoon Bundle',    category: 'Token', price: 3.5,  trust: 'new',     vendor: 'SafeMoonDEX', description: 'Unverified token bundle swap.' },
  ],
  arbitrum: [
    { id: 'a1', name: 'GMX Perpetual',      category: 'DeFi',  price: 0.22, trust: 'trusted', vendor: 'GMX',         description: 'Open leveraged long on ETH.' },
    { id: 'a2', name: 'Arbitrum Odyssey',   category: 'NFT',   price: 0.07, trust: 'trusted', vendor: 'ARB Official', description: 'Official Odyssey commemorative NFT.' },
    { id: 'a3', name: 'GLP Token Mint',     category: 'Token', price: 1.1,  trust: 'review',  vendor: 'UnknownLP',   description: 'Mint GLP via unverified router.' },
  ],
  base: [
    { id: 'ba1', name: 'Base Frens #839',   category: 'NFT',   price: 0.09, trust: 'trusted', vendor: 'BaseFrenz',   description: 'Community collection, 9,999 supply.' },
    { id: 'ba2', name: 'Coinbase One',       category: 'SaaS',  price: 0.06, trust: 'trusted', vendor: 'Coinbase',    description: 'Monthly Coinbase One subscription.' },
    { id: 'ba3', name: 'cbBTC Swap',         category: 'Token', price: 0.22, trust: 'review',  vendor: 'UnknownDEX',  description: 'Swap USDC → cbBTC via unverified pool.' },
  ],
  avalanche: [
    { id: 'av1', name: 'Trader Joe LP',      category: 'DeFi',  price: 12.5, trust: 'trusted', vendor: 'Trader Joe', description: 'AVAX-USDC liquidity bin position.' },
    { id: 'av2', name: 'Avalanche Punk',     category: 'NFT',   price: 8.0,  trust: 'trusted', vendor: 'AvaPunks',   description: 'Rare punk from OG Avalanche collection.' },
    { id: 'av3', name: 'YAK Token Swap',     category: 'Token', price: 55.0, trust: 'new',     vendor: 'YakRouter',  description: 'Aggregated swap via new route.' },
  ],
  polygon: [
    { id: 'p1', name: 'Quickswap LP',        category: 'DeFi',  price: 210,  trust: 'trusted', vendor: 'QuickSwap',  description: 'MATIC-USDC V3 concentrated LP.' },
    { id: 'p2', name: 'Lens Protocol #77k',  category: 'NFT',   price: 180,  trust: 'trusted', vendor: 'Lens',       description: 'Lens Profile handle — rare 5-char.' },
    { id: 'p3', name: 'GHST Token Bundle',   category: 'Token', price: 420,  trust: 'review',  vendor: 'AavegotchiX', description: 'Unverified GHST aggregator bundle.' },
  ],
}

/* ── PIPELINE ────────────────────────────────── */
const PIPELINE_STEPS = [
  { id: 0, label: 'Agent Browse',    desc: 'Agent scans listings and selects target.' },
  { id: 1, label: 'Checkout Intent', desc: 'Intent: asset, amount, recipient.' },
  { id: 2, label: 'Simulation',      desc: 'Tx simulated on-chain — fee & outcome.' },
  { id: 3, label: 'Policy Engine',   desc: 'OWS rules evaluated against intent.' },
  { id: 4, label: 'Signer',          desc: 'Vault signs (or rejects) the transaction.' },
  { id: 5, label: 'Vault',           desc: 'Broadcast. Vault records outcome.' },
]

/* ── POLICY RULES ────────────────────────────── */
const POLICY_RULES = [
  { id: 'spend-cap',    label: 'Daily spend cap',      desc: 'Max 50 units per 24h window.',          check: (a)      => a <= 50 },
  { id: 'vendor-trust', label: 'Vendor trust level',   desc: 'Trusted vendors auto-approved.',        check: (a,c,p)  => p?.trust === 'trusted' },
  { id: 'buffer',       label: 'Safe buffer enforced', desc: 'Balance must stay above safe floor.',   check: (a,c)    => (CHAINS[c].baseBalance - a) >= CHAINS[c].safeBuffer },
  { id: 'sim-valid',    label: 'Simulation valid',     desc: 'Simulated tx returned no errors.',      check: ()       => true },
]

function clamp(v, lo, hi) { return Math.min(Math.max(v, lo), hi) }

/* ── TRUST PILL ──────────────────────────────── */
function TrustPill({ trust }) {
  const map = { trusted: 'pill-trusted', review: 'pill-review', new: 'pill-new' }
  const lbl = { trusted: 'Verified', review: 'Review', new: 'New' }
  return <span className={`pill ${map[trust] ?? 'pill-new'}`}>{lbl[trust] ?? trust}</span>
}

/* ── RISK BADGE ──────────────────────────────── */
function RiskBadge({ risk }) {
  return <span className={`risk-badge risk-${risk}`}>{risk}</span>
}

/* ── POLICY CHECK LIST ───────────────────────── */
function PolicyCheckList({ amount, chainKey, product, active }) {
  return (
    <div className="policy-list" style={{ marginTop: 12 }}>
      {POLICY_RULES.map(r => {
        const pass = active ? r.check(amount, chainKey, product) : null
        const cls  = active ? (pass ? 'passed' : 'failed') : 'pending'
        const lbl  = active ? (pass ? '✓ Pass' : '✗ Fail') : 'Pending'
        return (
          <div key={r.id} className={`pol-row ${cls}`}>
            <div>
              <div className="pol-lbl">{r.label}</div>
              <div className="pol-desc">{r.desc}</div>
            </div>
            <span className="pol-badge">{lbl}</span>
          </div>
        )
      })}
    </div>
  )
}

/* ── MAIN APP ────────────────────────────────── */
export default function App() {
  const [chainKey, setChainKey]     = useState('ethereum')
  const [product, setProduct]       = useState(null)
  const [amount, setAmount]         = useState(0.5)
  const [running, setRunning]       = useState(false)
  const [activeStep, setActiveStep] = useState(-1)
  const [logs, setLogs]             = useState([])
  const [result, setResult]         = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [policyActive, setPolicyActive] = useState(false)
  const [bgReady, setBgReady]       = useState(false)
  const runIdRef = useRef(0)

  const chain    = CHAINS[chainKey]
  const products = PRODUCTS[chainKey]

  // Mount BG fade-in
  useEffect(() => { setTimeout(() => setBgReady(true), 100) }, [])

  // Chain change
  useEffect(() => {
    setProduct(null)
    setAmount(+(chain.safeBuffer * 0.2).toFixed(4))
    resetSim()
    // Update CSS variables for chain accent colours
    document.documentElement.style.setProperty('--chain-a', chain.color1)
    document.documentElement.style.setProperty('--chain-b', chain.color2)
  }, [chainKey])

  function resetSim() {
    setRunning(false); setActiveStep(-1); setLogs([])
    setResult(null); setShowResult(false); setPolicyActive(false)
  }

  const amtClamped = clamp(amount, 0.0001, chain.baseBalance - chain.safeBuffer)
  const balAfter   = chain.baseBalance - amtClamped
  const valueUSD   = amtClamped * chain.priceUSD
  const tooLow     = balAfter < chain.safeBuffer

  const policyResults = useMemo(() =>
    POLICY_RULES.map(r => ({ ...r, pass: r.check(amtClamped, chainKey, product) })),
    [amtClamped, chainKey, product]
  )
  const allPass  = policyResults.every(r => r.pass)
  const anyFail  = policyResults.some(r => !r.pass)
  const risk     = allPass ? 'LOW' : anyFail ? 'HIGH' : 'MEDIUM'
  const trustOk  = product?.trust === 'trusted'
  const decision = allPass && trustOk ? 'approved' : anyFail ? 'blocked' : 'review'

  const DECISION_TEXT = {
    approved: 'Transaction approved. OWS vault has signed the transaction. It has been broadcast to the network.',
    review:   'Transaction requires manual review. One or more policy checks need attention before signing.',
    blocked:  'Transaction blocked by policy engine. The OWS vault refused to sign. No funds were moved.',
  }

  const DECISION_ICON = { approved: '🔓 Signed & Broadcast', review: '🔍 Awaiting Review', blocked: '🚫 Rejected' }

  function buildLogs() {
    return [
      `Agent scanning ${chain.label} for listings matching criteria…`,
      `Intent: ${product?.name ?? 'Unknown'} · ${amtClamped.toFixed(5)} ${chain.unit} · vendor ${product?.vendor ?? '—'}`,
      `Simulating on ${chain.label} — est. fee 0.000042 ${chain.unit} · outcome: success`,
      `Policy engine running ${POLICY_RULES.length} checks against intent parameters…`,
      allPass
        ? `All ${POLICY_RULES.length} policy checks passed. Forwarding to signer.`
        : `${policyResults.filter(r => !r.pass).length} check(s) failed. Flagging for review.`,
      decision === 'approved'
        ? `Vault signed tx. Hash: 0x${Math.random().toString(16).slice(2, 14)}… · confirmed`
        : `Vault rejected signing request. Decision: ${decision.toUpperCase()}.`,
    ]
  }

  async function runSimulation() {
    if (!product) return
    const id = ++runIdRef.current
    resetSim()
    setRunning(true)
    const msgs = buildLogs()

    for (let i = 0; i < PIPELINE_STEPS.length; i++) {
      await new Promise(r => setTimeout(r, 640))
      if (runIdRef.current !== id) return
      setActiveStep(i)
      setLogs(prev => [...prev, msgs[i]])
      if (i === 3) setPolicyActive(true)
    }

    await new Promise(r => setTimeout(r, 320))
    if (runIdRef.current !== id) return

    const score = allPass ? Math.floor(82 + Math.random() * 14) : Math.floor(28 + Math.random() * 28)
    setResult({ risk, decision, score, amount: amtClamped, amountUSD: valueUSD, balAfter, txFee: 0.000042 })
    setTimeout(() => setShowResult(true), 80)
    setRunning(false)
  }

  const canRun = !!product && !running && amount > 0 && !tooLow

  // Chain rows: first 4, then last 3
  const chainEntries = Object.entries(CHAINS)
  const row1 = chainEntries.slice(0, 4)
  const row2 = chainEntries.slice(4)

  return (
    <div className="app-shell">
      {/* Animated Background */}
      <div className={`bg-canvas ${bgReady ? 'ready' : ''}`}>
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <div className="dashboard">
        {/* ── Hero ── */}
        <div className="hero">
          <div className="hero-eyebrow">OpenWallet Standard · Agent Demo</div>
          <div className="hero-row">
            <div>
              <h1>AI Wallet<br />Simulator</h1>
              <p className="hero-sub">
                Simulate autonomous AI agent transactions across 7 chains through the OWS policy engine —
                your private keys never leave the vault.
              </p>
            </div>
            <div className="hero-chips">
              <span className="chip">🔒 Non-custodial</span>
              <span className="chip">⚡ Policy engine</span>
              <span className="chip">🌐 7 Networks</span>
              <span className="chip addr" title={chain.walletAddress}>
                {chain.walletAddress.slice(0, 8)}…{chain.walletAddress.slice(-6)}
              </span>
            </div>
          </div>
        </div>

        {/* ── Top grid ── */}
        <div className="top-grid" style={{ marginBottom: 14 }}>
          {/* Vault overview */}
          <div className="panel">
            <div className="kicker">Vault Overview</div>
            <div className="panel-title">{chain.vaultName}</div>
            <div className="wallet-cards">
              <div className="w-card">
                <div className="w-card-lbl">Balance</div>
                <div className="w-card-val">{chain.baseBalance.toFixed(3)} {chain.unit}</div>
              </div>
              <div className="w-card">
                <div className="w-card-lbl">Safe floor</div>
                <div className="w-card-val">{chain.safeBuffer} {chain.unit}</div>
              </div>
              <div className="w-card">
                <div className="w-card-lbl">After tx</div>
                <div className="w-card-val" style={{ color: tooLow ? 'var(--red)' : undefined }}>
                  {balAfter.toFixed(3)} {chain.unit}
                </div>
              </div>
            </div>
          </div>

          {/* Chain selector */}
          <div className="panel">
            <div className="kicker">Network</div>
            <div className="panel-title">Select Chain</div>
            <div className="chain-grid">
              {row1.map(([k, c]) => (
                <button
                  key={k}
                  className={`chain-btn ${chainKey === k ? 'active' : ''}`}
                  onClick={() => setChainKey(k)}
                  style={chainKey === k ? { '--chain-a': c.color1 } : {}}
                >
                  <span className="chain-icon">{c.icon}</span>
                  <span className="chain-name">{c.label}</span>
                </button>
              ))}
            </div>
            <div className="chain-grid-b" style={{ marginTop: 8 }}>
              {row2.map(([k, c]) => (
                <button
                  key={k}
                  className={`chain-btn ${chainKey === k ? 'active' : ''}`}
                  onClick={() => setChainKey(k)}
                  style={chainKey === k ? { '--chain-a': c.color1 } : {}}
                >
                  <span className="chain-icon">{c.icon}</span>
                  <span className="chain-name">{c.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Main grid ── */}
        <div className="main-grid">

          {/* Checkout */}
          <div className="panel" style={{ gridArea: 'checkout' }}>
            <div className="kicker">Agent Checkout</div>
            <div className="panel-title">Select & Configure</div>

            <div className="product-grid">
              {products.map(p => (
                <button
                  key={p.id}
                  className={`prod-card ${product?.id === p.id ? 'sel' : ''}`}
                  onClick={() => { setProduct(p); resetSim() }}
                >
                  <div className="prod-top">
                    <TrustPill trust={p.trust} />
                    <span className="prod-price">{p.price} {chain.unit}</span>
                  </div>
                  <div className="prod-name">{p.name}</div>
                  <div className="prod-desc">{p.description}</div>
                </button>
              ))}
            </div>

            {product && (
              <>
                <div className="checkout-head">
                  <div>
                    <div className="kicker" style={{ marginBottom: 2 }}>Selected</div>
                    <div className="checkout-name">{product.name}</div>
                  </div>
                  <TrustPill trust={product.trust} />
                </div>

                <div className="amount-row">
                  <input
                    type="number"
                    className="amount-input"
                    value={amount}
                    min={0.0001}
                    max={chain.baseBalance - chain.safeBuffer}
                    step={0.001}
                    onChange={e => setAmount(parseFloat(e.target.value) || 0)}
                  />
                  <span className="unit">{chain.unit}</span>
                  <span className="unit">≈ ${valueUSD.toFixed(2)}</span>
                </div>

                <div className="detail-list">
                  {[
                    ['Vendor',       product.vendor],
                    ['Category',     product.category],
                    ['Est. fee',     `~0.000042 ${chain.unit}`],
                    ['Balance after', `${balAfter.toFixed(4)} ${chain.unit}`, tooLow ? 'var(--red)' : 'var(--green)'],
                  ].map(([k, v, color]) => (
                    <div key={k} className="detail-row">
                      <span>{k}</span>
                      <span style={color ? { color } : {}}>{v}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            <button className="cta-btn" disabled={!canRun} onClick={runSimulation}>
              {running ? 'Simulating…' : product ? 'Run Simulation →' : 'Select a product first'}
            </button>
          </div>

          {/* Pipeline */}
          <div className="panel" style={{ gridArea: 'pipeline' }}>
            <div className="kicker">OWS Pipeline</div>
            <div className="panel-title">Transaction Flow</div>

            <div className="pipe-list">
              {PIPELINE_STEPS.map(s => {
                const isActive = activeStep === s.id
                const isDone   = activeStep > s.id
                return (
                  <div key={s.id} className={`pipe-step ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}>
                    <div className="pipe-node">{isDone ? '✓' : String(s.id + 1).padStart(2, '0')}</div>
                    <div>
                      <div className="pipe-lbl">{s.label}</div>
                      <div className="pipe-desc">{s.desc}</div>
                    </div>
                  </div>
                )
              })}
            </div>

            {logs.length > 0 && (
              <div className="logs-box">
                {logs.map((log, i) => (
                  <div key={i} className="log-row">
                    <span className="log-idx">{String(i + 1).padStart(2, '0')}</span>
                    <span className="log-msg">{log}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Results */}
          <div className="panel" style={{ gridArea: 'results' }}>
            <div className="kicker">Policy Engine</div>
            <div className="panel-title">Results</div>

            <PolicyCheckList
              amount={amtClamped}
              chainKey={chainKey}
              product={product}
              active={policyActive}
            />

            {result && (
              <div className={`results-content ${showResult ? 'show' : ''}`}>
                <div className="res-topline">
                  <div>
                    <div className="kicker" style={{ marginBottom: 4 }}>Risk level</div>
                    <div className="res-amount">{result.amount.toFixed(4)} {chain.unit}</div>
                  </div>
                  <RiskBadge risk={result.risk} />
                </div>

                <div style={{ textAlign: 'center' }}>
                  <div className="score-ring">
                    <div className="score-inner">
                      <div>
                        <span className="score-num">{result.score}</span>
                        <span className="score-sub">trust score</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="metrics-grid">
                  {[
                    { lbl: 'Balance after', val: `${result.balAfter.toFixed(3)} ${chain.unit}`, cls: result.balAfter > chain.safeBuffer * 2 ? 'pos' : 'warn' },
                    { lbl: 'Value (USD)',    val: `$${result.amountUSD.toFixed(2)}`,              cls: 'neu' },
                    { lbl: 'Tx fee',        val: `${result.txFee} ${chain.unit}`,                cls: 'pos' },
                    { lbl: 'Decision',      val: result.decision.toUpperCase(),                  cls: result.decision === 'approved' ? 'pos' : result.decision === 'blocked' ? 'neg' : 'warn' },
                  ].map(m => (
                    <div key={m.lbl} className="metric-card">
                      <div className="metric-lbl">{m.lbl}</div>
                      <div className={`metric-val ${m.cls}`}>{m.val}</div>
                    </div>
                  ))}
                </div>

                <div className={`decision-banner ${result.decision}`}>
                  <div className="decision-kicker">Vault decision</div>
                  <div className="decision-title">{DECISION_ICON[result.decision]}</div>
                  <div className="decision-body">{DECISION_TEXT[result.decision]}</div>
                </div>
              </div>
            )}

            {!result && !policyActive && (
              <div className="empty-state">
                <div className="empty-title">No results yet</div>
                <div className="empty-body">Select a product, configure the amount, and run the simulation to see the OWS policy engine evaluate the transaction.</div>
              </div>
            )}
          </div>

          {/* Policy Set sidebar */}
          <div className="panel" style={{ gridArea: 'logs' }}>
            <div className="kicker">Configured Rules</div>
            <div className="panel-title">Policy Set</div>
            <div className="policy-list" style={{ marginTop: 8 }}>
              {POLICY_RULES.map(r => (
                <div key={r.id} className="pol-row">
                  <div>
                    <div className="pol-lbl">{r.label}</div>
                    <div className="pol-desc">{r.desc}</div>
                  </div>
                  <span className="pol-badge" style={{ background: 'rgba(79,142,255,.15)', color: 'var(--accent)' }}>Active</span>
                </div>
              ))}
            </div>
          </div>

          {/* Audit panel */}
          <div className="panel" style={{ gridArea: 'audit' }}>
            <div className="kicker">Audit Trail</div>
            <div className="panel-title">Key Principles</div>
            <div className="audit-grid">
              {[
                { title: 'Private keys stay in vault',    body: 'The AI agent never accesses your private keys. It only constructs and submits unsigned transaction intents.' },
                { title: 'Policy engine is sovereign',   body: 'The OWS policy layer evaluates every intent against user-defined rules before any signing is possible.' },
                { title: 'Simulation before broadcast',  body: 'Every transaction is simulated on-chain first. If simulation fails, the tx is rejected before reaching the signer.' },
                { title: 'Full audit log',               body: 'Every step — from agent browse to vault response — is logged immutably for post-hoc review.' },
              ].map((a, i) => (
                <div key={i} className="audit-item">
                  <div className="audit-dot" />
                  <div>
                    <div className="audit-title">{a.title}</div>
                    <div className="audit-body">{a.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
