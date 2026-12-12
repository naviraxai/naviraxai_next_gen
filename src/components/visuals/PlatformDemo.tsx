'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Icon, type IconName } from '@/components/ui/Icon';

/**
 * Navirax Flow – illustrative product walkthrough ("video" built in SVG/CSS).
 * Sample process: Loan Origination. All names and data are fictional samples.
 */

const SCENE_MS = 9000;
const st = (o: Record<string, string | number>) => o as CSSProperties;
const delay = (s: number) => st({ animationDelay: `${s}s` });

const scenes: { id: string; icon: IconName; label: string; title: string; caption: string }[] = [
  { id: 'workspace', icon: 'layers', label: 'Workspace', title: 'Workspaces & Assets', caption: 'Organise work into spaces and projects. Processes, data objects, forms, rules, connections and templates are versioned assets you can share by role.' },
  { id: 'design', icon: 'workflow', label: 'Design', title: 'Process Studio', caption: 'Model complex BPMN 2.0 processes: parallel branches, sub-processes, timers, retries, rules, AI and human tasks, from a grouped, searchable palette.' },
  { id: 'configure', icon: 'code', label: 'Configure', title: 'Task Properties', caption: 'Every task type has its own panel. Connect REST APIs (paste a cURL), SQL or NoSQL data, documents and AI, map variables and set retry and failure policies.' },
  { id: 'rules', icon: 'target', label: 'Rules', title: 'Rules & Decision Tables', caption: 'Business teams own the logic. Build rule sets and decision tables, test them with sample data and see exactly which rules passed.' },
  { id: 'ui', icon: 'box', label: 'UI Builder', title: 'UI Builder', caption: 'Design the screens for each human task by dragging components and binding them to process data, ready for desktop and mobile.' },
  { id: 'test', icon: 'check', label: 'Test run', title: 'Validate & Test Run', caption: 'Validate the whole model, then dry-run it with sample data. Parallel branches execute together while you inspect every variable.' },
  { id: 'deploy', icon: 'cloud', label: 'Deploy', title: 'Versions & Deployment', caption: 'Every save is a version. Promote through Dev, UAT and Production, restore any earlier version, and roll back in one click.' },
  { id: 'monitor', icon: 'eye', label: 'Monitor', title: 'Live Process Monitor', caption: 'Follow any case on the live diagram, inspect node inputs and outputs, let AI explain where and why it is waiting, and recover parked steps.' },
  { id: 'queues', icon: 'users', label: 'Queues', title: 'Work Queues & Access', caption: 'Human tasks land in role-based work queues with round-robin, least-loaded or rule-based assignment, SLA timers, permissions and a full audit trail.' }
];

/* ======================= Diagram ======================= */
type NodeT = { id: string; x: number; y: number; t: string; tag: string; sub?: boolean };
const W = 104;
const H = 48;
const N: NodeT[] = [
  { id: 'intake', x: 60, y: 156, t: 'Application', tag: 'USER · FORM' },
  { id: 'ai', x: 186, y: 156, t: 'Read documents', tag: 'AI · OCR' },
  { id: 'kyc', x: 378, y: 86, t: 'KYC check', tag: 'SERVICE · REST' },
  { id: 'credit', x: 378, y: 226, t: 'Credit bureau', tag: 'SERVICE · REST' },
  { id: 'rules', x: 572, y: 156, t: 'Eligibility', tag: 'BUSINESS RULES' },
  { id: 'auto', x: 762, y: 86, t: 'Generate offer', tag: 'DOCUMENT · PDF' },
  { id: 'review', x: 762, y: 226, t: 'Credit review', tag: 'USER · QUEUE' },
  { id: 'disburse', x: 890, y: 156, t: 'Disbursement', tag: 'SUB-PROCESS', sub: true }
];
const E = [
  'M40 180 H60',
  'M164 180 H186',
  'M290 180 H306',
  'M330 156 V110 H378',
  'M330 204 V250 H378',
  'M482 110 H530 V156',
  'M482 250 H530 V204',
  'M554 180 H572',
  'M676 180 H690',
  'M714 156 V110 H762',
  'M714 204 V250 H762',
  'M866 110 H942 V156',
  'M866 250 H942 V204',
  'M994 180 H1018',
  'M814 274 V304'
];
const buildNode: Record<string, number> = { intake: 0.8, ai: 1.4, kyc: 2.4, credit: 2.7, rules: 3.7, auto: 4.6, review: 4.9, disburse: 5.8 };
const buildEdge = [0.6, 1.2, 1.8, 2.2, 2.4, 3.0, 3.2, 3.5, 4.1, 4.4, 4.6, 5.5, 5.6, 6.3, 5.3];

type Mode = 'build' | 'static' | 'test' | 'monitor';

function Diagram({ mode, selected }: { mode: Mode; selected?: string }) {
  const b = mode === 'build';
  const pop = (s: number) => (b ? { className: 'fx-pop', style: delay(s) } : {});
  const done = new Set(['intake', 'ai', 'kyc', 'credit', 'rules']);
  const nodeCls = (id: string) =>
    [
      'fx-node',
      selected === id ? 'is-selected' : '',
      mode === 'monitor' && done.has(id) ? 'is-done' : '',
      mode === 'monitor' && id === 'review' ? 'is-waiting' : '',
      mode === 'test' ? `fx-t-${id}` : ''
    ].join(' ');

  return (
    <svg viewBox="0 0 1060 340" className={`fx-svg fx-${mode}`}>
      <defs>
        <marker id="fxArrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L8 4 L0 8 z" fill="rgba(130,170,255,0.7)" />
        </marker>
      </defs>
      {/* lanes */}
      <g className="fx-lanes">
        <rect x="4" y="40" width="1052" height="290" rx="10" />
        <text x="16" y="58">Retail Loans · Loan Origination</text>
      </g>
      <g className="fx-edges">
        {E.map((p, i) => (
          <path key={p} d={p} pathLength={1} markerEnd="url(#fxArrow)" className={b ? 'fx-draw' : mode === 'monitor' && i < 9 ? 'is-done' : ''} style={b ? delay(buildEdge[i]) : undefined} />
        ))}
      </g>
      {mode === 'test' && (
        <>
          <path className="fx-token" d="M40 180 H306 L330 156 V110 H530 V156 L554 180 H690 L714 156 V110 H942 V156 L994 180 H1018" pathLength={100} />
          <path className="fx-token fx-token-b" d="M40 180 H306 L330 204 V250 H530 V204" pathLength={100} />
        </>
      )}
      <g {...pop(0.3)}>
        <circle cx="28" cy="180" r="12" className="fx-start" />
      </g>
      {/* parallel gateways */}
      {[330, 530].map((cx, i) => (
        <g key={cx} {...pop(i ? 3.3 : 2.0)} className={`${b ? 'fx-pop' : ''} fx-gw ${mode === 'monitor' ? 'is-done' : ''}`}>
          <path d={`M${cx} 156 L${cx + 24} 180 L${cx} 204 L${cx - 24} 180 Z`} />
          <text x={cx} y="186" className="fx-gw-mark">+</text>
        </g>
      ))}
      {/* exclusive gateway */}
      <g {...pop(4.2)} className={`${b ? 'fx-pop' : ''} fx-gw ${mode === 'monitor' ? 'is-done' : ''}`}>
        <path d="M714 156 L738 180 L714 204 L690 180 Z" />
        <text x="714" y="185" className="fx-gw-mark fx-x">×</text>
      </g>
      {N.map((n) => (
        <g key={n.id} {...pop(buildNode[n.id])}>
          <g className={nodeCls(n.id)}>
            <rect x={n.x} y={n.y} width={W} height={H} rx="9" className={n.sub ? 'fx-sub' : ''} />
            <text x={n.x + 9} y={n.y + 16} className="fx-tag">{n.tag}</text>
            <text x={n.x + 9} y={n.y + 34} className="fx-name">{n.t}</text>
            {n.sub && <text x={n.x + W / 2} y={n.y + H - 3} className="fx-plus">⊞</text>}
          </g>
        </g>
      ))}
      {/* boundary events + badges */}
      <g {...pop(3.0)}>
        <circle cx="470" cy="274" r="9" className="fx-boundary" />
        <text x="470" y="278" className="fx-bico">◷</text>
        <text x="484" y="296" className="fx-note">30s timeout</text>
        <circle cx="474" cy="230" r="8" className="fx-badge" />
        <text x="474" y="234" className="fx-bico">↻</text>
      </g>
      <g {...pop(5.2)}>
        <circle cx="854" cy="226" r="9" className="fx-boundary" />
        <text x="854" y="230" className="fx-bico">◷</text>
        <text x="870" y="222" className="fx-note">SLA 4h</text>
        <circle cx="814" cy="316" r="11" className="fx-end fx-end-alt" />
        <text x="832" y="320" className="fx-note">Declined</text>
      </g>
      <g {...pop(6.6)}>
        <circle cx="1030" cy="180" r="11" className="fx-end" />
      </g>
      {/* labels on gateway branches */}
      {(
        <g className={b ? 'fx-pop' : ''} style={b ? delay(4.8) : undefined}>
          <text x="722" y="102" className="fx-flow">eligible</text>
          <text x="722" y="266" className="fx-flow">refer</text>
          <text x="338" y="102" className="fx-flow">parallel</text>
        </g>
      )}
    </svg>
  );
}

/* ======================= Shell ======================= */
const rail: { icon: IconName; id: string }[] = [
  { icon: 'layers', id: 'workspace' },
  { icon: 'workflow', id: 'design' },
  { icon: 'target', id: 'rules' },
  { icon: 'box', id: 'ui' },
  { icon: 'cloud', id: 'deploy' },
  { icon: 'eye', id: 'monitor' },
  { icon: 'users', id: 'queues' }
];

function Shell({ active, toolbar, children }: { active: string; toolbar?: ReactNode; children: ReactNode }) {
  const map: Record<string, string> = { configure: 'design', test: 'design' };
  const a = map[active] ?? active;
  return (
    <div className="fx-shell">
      <nav className="fx-rail">
        <span className="fx-logo">N</span>
        {rail.map((r) => (
          <span key={r.id} className={`fx-rail-i ${r.id === a ? 'is-on' : ''}`}>
            <Icon name={r.icon} size={16} />
          </span>
        ))}
      </nav>
      <div className="fx-main">
        {toolbar && <div className="fx-toolbar">{toolbar}</div>}
        <div className="fx-body">{children}</div>
      </div>
    </div>
  );
}

const Tb = ({ items, hot }: { items: string[]; hot?: string }) => (
  <>
    {items.map((t) => (
      <span key={t} className={`fx-tb ${t === hot ? 'is-hot' : ''} ${t === '|' ? 'fx-sep' : ''}`}>
        {t === '|' ? '' : t}
      </span>
    ))}
  </>
);
const designBar = ['↶', '↷', '|', 'Validate', 'Test run', '|', 'Save', 'Deploy', '|', 'Export BPMN', 'SVG'];

/* ======================= Scenes ======================= */
const assets: { i: string; n: string; k: string; v: string }[] = [
  { i: '⬡', n: 'Loan Origination', k: 'Process', v: 'v1.4 · Production' },
  { i: '▦', n: 'Applicant', k: 'Data object', v: '24 fields' },
  { i: '▤', n: 'Application Form', k: 'UI page', v: 'Desktop + mobile' },
  { i: '◆', n: 'Eligibility', k: 'Rule set', v: '4 rules' },
  { i: '▥', n: 'Pricing Matrix', k: 'Decision table', v: '12 rows' },
  { i: '⇄', n: 'Credit Bureau API', k: 'Connection', v: 'REST · OAuth' },
  { i: '✉', n: 'Offer Letter', k: 'Document template', v: 'PDF' },
  { i: '⬡', n: 'Disbursement', k: 'Sub-process', v: 'v2.0' }
];

function SceneWorkspace() {
  return (
    <Shell active="workspace" toolbar={<Tb items={['+ New asset', 'Import', '|', 'Share']} hot="+ New asset" />}>
      <div className="fx-split">
        <aside className="fx-tree">
          <p className="fx-h">Spaces</p>
          <p className="fx-tree-i is-open">▾ Lending</p>
          <p className="fx-tree-i fx-in1 is-sel">▾ Retail Loans</p>
          <p className="fx-tree-i fx-in1">▸ SME Credit</p>
          <p className="fx-tree-i">▸ Customer Service</p>
          <p className="fx-tree-i">▸ Operations</p>
          <p className="fx-h fx-mt">Shared with</p>
          <p className="fx-share"><i>CO</i> Credit Ops <em>Editor</em></p>
          <p className="fx-share"><i>RK</i> Risk Team <em>Viewer</em></p>
        </aside>
        <div className="fx-grid">
          {assets.map((a, n) => (
            <div key={a.n} className="fx-asset" style={delay(0.3 + n * 0.35)}>
              <span className="fx-asset-ic">{a.i}</span>
              <strong>{a.n}</strong>
              <small>{a.k}</small>
              <em>{a.v}</em>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

const paletteGroups: { g: string; items: string[] }[] = [
  { g: 'Events', items: ['Start', 'End', 'Timer', 'Message', 'Signal'] },
  { g: 'Activities', items: ['User task', 'Service task', 'AI task', 'Script task', 'Business rule', 'Sub-process'] },
  { g: 'Gateways', items: ['Exclusive', 'Parallel', 'Inclusive'] },
  { g: 'Data', items: ['Data object', 'Data store'] },
  { g: 'Error handling', items: ['Retry task', 'Boundary error'] }
];

function SceneDesign() {
  return (
    <Shell active="design" toolbar={<Tb items={designBar} />}>
      <div className="fx-split fx-split-pal">
        <aside className="fx-palette">
          <span className="fx-search"><span className="fx-typing" style={st({ '--n': 4 })}>task</span></span>
          {paletteGroups.map((g, gi) => (
            <div key={g.g} className="fx-pg" style={delay(gi * 0.1)}>
              <p className="fx-h">{g.g}</p>
              <div className="fx-pg-items">
                {g.items.map((it) => (
                  <span key={it} className={`fx-chip ${/task|Business|Sub/.test(it) ? 'is-match' : ''}`}>{it}</span>
                ))}
              </div>
            </div>
          ))}
        </aside>
        <div className="fx-canvas">
          <div className="fx-pan"><Diagram mode="build" /></div>
          <span className="fx-cursor" />
          <div className="fx-minimap"><span /></div>
        </div>
      </div>
    </Shell>
  );
}

function Field({ l, v, d, n = 14 }: { l: string; v: string; d: number; n?: number }) {
  return (
    <label className="fx-field">
      {l}
      <span className="fx-input fx-typing" style={st({ '--n': n, animationDelay: `${d}s` })}>{v}</span>
    </label>
  );
}

function SceneConfigure() {
  return (
    <Shell active="configure" toolbar={<Tb items={designBar} hot="Save" />}>
      <div className="fx-split fx-split-props">
        <div className="fx-canvas">
          <div className="fx-pan"><Diagram mode="static" selected="credit" /></div>
        </div>
        <aside className="fx-props">
          <p className="fx-h">Service task · Credit bureau</p>
          <div className="fx-tabs">
            <span className="is-on">REST</span><span>SQL</span><span>NoSQL</span><span>Document</span><span>AI</span>
          </div>
          <span className="fx-curl">⇪ Import from cURL</span>
          <div className="fx-row2">
            <Field l="Method" v="POST" d={1.2} n={4} />
            <Field l="Auth" v="OAuth 2.0" d={1.4} n={9} />
          </div>
          <Field l="Endpoint" v="{{creditApi}}/v2/score" d={1.7} n={22} />
          <p className="fx-h fx-mt">Variable mapping</p>
          <p className="fx-map" style={delay(2.6)}><code>applicant.pan</code> → <code>body.id</code></p>
          <p className="fx-map" style={delay(3.0)}><code>response.score</code> → <code>creditScore</code></p>
          <p className="fx-h fx-mt">Reliability</p>
          <div className="fx-pills" style={delay(3.6)}>
            <span>Retry 3×</span><span>Exponential</span><span>Timeout 30s</span><span className="is-warn">On failure: park</span>
          </div>
          <span className="fx-ok" style={delay(4.6)}><Icon name="check" size={13} /> Auto-saved · v1.4 draft</span>
        </aside>
      </div>
    </Shell>
  );
}

const ruleRows = [
  ['Age between 21 and 60', 'applicant.age'],
  ['Monthly income ≥ 25,000', 'applicant.income'],
  ['Credit score ≥ 700', 'creditScore'],
  ['Debt-to-income ≤ 45%', 'dti']
];

function SceneRules() {
  return (
    <Shell active="rules" toolbar={<Tb items={['+ Rule', '+ Decision table', '|', 'Test', 'Publish']} hot="Test" />}>
      <div className="fx-rules-grid">
        <div className="fx-card">
          <p className="fx-h">Rule set · Eligibility <em className="fx-ver">v3</em></p>
          {ruleRows.map(([r, f], i) => (
            <div key={r} className="fx-rule" style={delay(0.3 + i * 0.3)}>
              <span className="fx-rule-n">{i + 1}</span>
              <span>{r}<small>{f}</small></span>
              <span className="fx-pass" style={delay(3.4 + i * 0.35)}>PASS</span>
            </div>
          ))}
        </div>
        <div className="fx-card">
          <p className="fx-h">Decision table · Pricing Matrix</p>
          <table className="fx-table">
            <thead><tr><th>Score</th><th>Amount</th><th>Rate</th><th>Tenure</th></tr></thead>
            <tbody>
              <tr style={delay(0.8)}><td>≥ 780</td><td>any</td><td>9.9%</td><td>60m</td></tr>
              <tr style={delay(1.1)} className="fx-hit"><td>700 – 779</td><td>≤ 10L</td><td>10.9%</td><td>48m</td></tr>
              <tr style={delay(1.4)}><td>700 – 779</td><td>&gt; 10L</td><td>11.5%</td><td>48m</td></tr>
              <tr style={delay(1.7)}><td>&lt; 700</td><td>any</td><td>refer</td><td>—</td></tr>
            </tbody>
          </table>
        </div>
        <div className="fx-card fx-testbox">
          <p className="fx-h">Test with sample input</p>
          <pre className="fx-json" style={delay(2.2)}>{`{ "age": 34, "income": 68000,
  "creditScore": 742, "dti": 0.31,
  "amount": 650000 }`}</pre>
          <div className="fx-result" style={delay(5)}>
            <strong>ELIGIBLE</strong>
            <span>4 / 4 rules passed · rate 10.9% · 48m</span>
            <small>evaluated in 3 ms</small>
          </div>
        </div>
      </div>
    </Shell>
  );
}

const uiComps = ['Text', 'Number', 'Date', 'Select', 'Upload', 'Table', 'Section', 'Button'];
const uiFields = [
  ['Full name', 'applicant.fullName'],
  ['Date of birth', 'applicant.dob'],
  ['Monthly income', 'applicant.income'],
  ['Loan amount', 'loan.amount'],
  ['ID & address proof', 'documents[]']
];

function SceneUi() {
  return (
    <Shell active="ui" toolbar={<Tb items={['Desktop', 'Mobile', '|', 'Preview', 'Publish']} hot="Desktop" />}>
      <div className="fx-split fx-split-3">
        <aside className="fx-palette">
          <p className="fx-h">Components</p>
          <div className="fx-pg-items">
            {uiComps.map((c) => <span key={c} className="fx-chip">{c}</span>)}
          </div>
        </aside>
        <div className="fx-canvas fx-ui-canvas">
          <div className="fx-page">
            <p className="fx-page-t">Loan application</p>
            <div className="fx-page-grid">
              {uiFields.map(([l], i) => (
                <div key={l} className={`fx-uf ${i === 4 ? 'is-wide' : ''}`} style={delay(0.5 + i * 0.7)}>
                  <span>{l}</span>
                  <i>{i === 4 ? '⇪ Drop files' : ''}</i>
                </div>
              ))}
            </div>
            <span className="fx-btn" style={delay(4.3)}>Submit application</span>
          </div>
        </div>
        <aside className="fx-props">
          <p className="fx-h">Data binding</p>
          {uiFields.map(([l, b], i) => (
            <p key={l} className="fx-map" style={delay(0.9 + i * 0.7)}>
              <span>{l}</span> <code>{b}</code>
            </p>
          ))}
          <p className="fx-h fx-mt">Rules on this page</p>
          <p className="fx-map" style={delay(5)}><span>Show co-applicant</span> <code>if amount &gt; 10L</code></p>
        </aside>
      </div>
    </Shell>
  );
}

const checks = ['18 nodes configured', 'All paths reach an end event', 'Variables resolved', 'Connections reachable', 'Forms bound to data'];
const vars = [
  ['applicant.name', '"A. Sharma"'],
  ['documents.extracted', '3 fields · 0.97'],
  ['kycStatus', '"VERIFIED"'],
  ['creditScore', '742'],
  ['eligibility', '"ELIGIBLE"'],
  ['offer.rate', '10.9%']
];

function SceneTest() {
  return (
    <Shell active="test" toolbar={<Tb items={designBar} hot="Test run" />}>
      <div className="fx-split fx-split-props">
        <div className="fx-canvas">
          <div className="fx-pan"><Diagram mode="test" /></div>
          <div className="fx-validate">
            {checks.map((c, i) => (
              <span key={c} style={delay(0.2 + i * 0.25)}><Icon name="check" size={12} /> {c}</span>
            ))}
          </div>
        </div>
        <aside className="fx-props">
          <p className="fx-h">Variables · test run #12</p>
          {vars.map(([k, v], i) => (
            <p key={k} className="fx-var" style={delay(1 + i * 0.9)}>
              <code>{k}</code>
              <b>{v}</b>
            </p>
          ))}
          <span className="fx-ok" style={delay(7)}><Icon name="check" size={13} /> Completed in 1.8 s</span>
        </aside>
      </div>
    </Shell>
  );
}

function SceneDeploy() {
  return (
    <Shell active="deploy" toolbar={<Tb items={['Promote', 'Compare', '|', 'Rollback']} hot="Promote" />}>
      <div className="fx-deploy">
        <div className="fx-card">
          <p className="fx-h">Version history</p>
          {[
            ['v1.4', 'Added credit bureau retry', 'Draft', 'is-draft'],
            ['v1.3', 'Pricing matrix update', 'Production', 'is-prod'],
            ['v1.2', 'New KYC provider', 'Archived', ''],
            ['v1.1', 'Initial release', 'Archived', '']
          ].map(([v, m, s, c], i) => (
            <div key={v} className="fx-ver-row" style={delay(0.3 + i * 0.25)}>
              <b>{v}</b>
              <span>{m}</span>
              <em className={c}>{s}</em>
              {!c && <small>Restore</small>}
            </div>
          ))}
        </div>
        <div className="fx-card">
          <p className="fx-h">Promote v1.4</p>
          <div className="fx-envs">
            {['Development', 'UAT', 'Production'].map((e, i) => (
              <div key={e} className="fx-env" style={delay(1.2 + i * 1.8)}>
                <strong>{e}</strong>
                <small>{['2 servers', '2 servers', '4 servers'][i]}</small>
                <span className="fx-env-ok"><Icon name="check" size={12} /></span>
              </div>
            ))}
          </div>
          <div className="fx-progress"><span /></div>
          <p className="fx-live" style={delay(6.8)}><span className="dot-live" /> v1.4 live in Production · rollback to v1.3 available</p>
        </div>
      </div>
    </Shell>
  );
}

function SceneMonitor() {
  return (
    <Shell active="monitor" toolbar={<Tb items={['Case LN-48213', '|', 'Timeline', 'Variables', 'Retry from node']} hot="Case LN-48213" />}>
      <div className="fx-split fx-split-props">
        <div className="fx-canvas">
          <div className="fx-pan"><Diagram mode="monitor" selected="review" /></div>
          <div className="fx-instances">
            <span><b className="ok">●</b> 1,284 completed</span>
            <span><b className="run">●</b> 96 running</span>
            <span><b className="park">●</b> 2 parked</span>
          </div>
        </div>
        <aside className="fx-props">
          <p className="fx-h">Node · Credit review</p>
          <p className="fx-var"><code>input.dti</code><b>0.47</b></p>
          <p className="fx-var"><code>input.creditScore</code><b>742</b></p>
          <p className="fx-var"><code>assignee</code><b>Credit Ops queue</b></p>
          <div className="fx-ai" style={delay(1.2)}>
            <p className="fx-h"><Icon name="spark" size={12} /> AI explain</p>
            <p className="fx-ai-t fx-typing-block">
              This case is waiting for a credit review because the debt-to-income ratio (47%) is above the 45% auto-approval
              limit. All other checks passed. SLA: 3h 12m remaining.
            </p>
          </div>
        </aside>
      </div>
    </Shell>
  );
}

const tasks = [
  ['LN-48213', 'Credit review', 'Priya', '3h 12m', 'ok'],
  ['LN-48207', 'Credit review', 'Rahul', '1h 05m', 'ok'],
  ['LN-48199', 'Document recheck', 'Auto', '22m', 'warn'],
  ['LN-48188', 'Disbursement approval', 'Meera', 'overdue', 'bad'],
  ['LN-48181', 'Credit review', 'Arjun', '2h 40m', 'ok'],
  ['LN-48176', 'Verification call', 'Sana', '58m', 'ok'],
  ['LN-48170', 'Exception handling', 'Priya', '35m', 'warn']
];

function SceneQueues() {
  return (
    <Shell active="queues" toolbar={<Tb items={['My tasks', 'Team queue', '|', 'Reassign', 'Escalate']} hot="Team queue" />}>
      <div className="fx-queues">
        <div className="fx-baskets">
          {[['Credit review', 12], ['Verification', 5], ['Disbursement', 3], ['Exceptions', 2]].map(([n, c], i) => (
            <div key={n} className="fx-basket" style={delay(i * 0.2)}>
              <small>{n}</small>
              <strong>{c}</strong>
            </div>
          ))}
        </div>
        <div className="fx-card fx-tasks">
          <div className="fx-assign">
            <span className="fx-h">Assignment</span>
            <span className="fx-pill-on">Round-robin</span>
            <span>Least-loaded</span>
            <span>Rule-based</span>
          </div>
          <table className="fx-table">
            <thead><tr><th>Case</th><th>Task</th><th>Assignee</th><th>SLA</th></tr></thead>
            <tbody>
              {tasks.map(([c, t, a, s, k], i) => (
                <tr key={c} style={delay(0.6 + i * 0.25)}>
                  <td><code>{c}</code></td><td>{t}</td><td>{a}</td><td><span className={`fx-sla is-${k}`}>{s}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="fx-card fx-roles">
          <p className="fx-h">Roles & permissions</p>
          <table className="fx-table fx-matrix">
            <thead><tr><th /><th>Design</th><th>Deploy</th><th>Operate</th><th>Audit</th></tr></thead>
            <tbody>
              {[['Admin', 1, 1, 1, 1], ['Designer', 1, 0, 0, 1], ['Operator', 0, 0, 1, 0], ['Viewer', 0, 0, 0, 1]].map(([r, ...p], i) => (
                <tr key={r as string} style={delay(1.6 + i * 0.25)}>
                  <td>{r}</td>
                  {p.map((v, j) => <td key={j}>{v ? <span className="fx-tick">✓</span> : <span className="fx-dash">–</span>}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="fx-audit" style={delay(3.4)}>Audit · Priya completed LN-48202 · 14:02</p>
          <p className="fx-audit" style={delay(4)}>Audit · v1.4 promoted to Production · 13:47</p>
        </div>
      </div>
    </Shell>
  );
}

const renderScene = (id: string) =>
  ({
    workspace: <SceneWorkspace />,
    design: <SceneDesign />,
    configure: <SceneConfigure />,
    rules: <SceneRules />,
    ui: <SceneUi />,
    test: <SceneTest />,
    deploy: <SceneDeploy />,
    monitor: <SceneMonitor />,
    queues: <SceneQueues />
  })[id];

/* ======================= Player ======================= */
export function PlatformDemo() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [run, setRun] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const chaptersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const t = setInterval(() => {
      setElapsed((e) => {
        if (e + 100 >= SCENE_MS) {
          setI((v) => (v + 1) % scenes.length);
          setRun((r) => r + 1);
          return 0;
        }
        return e + 100;
      });
    }, 100);
    return () => clearInterval(t);
  }, [playing, visible]);

  useEffect(() => {
    const box = chaptersRef.current;
    const btn = box?.children[i] as HTMLElement | undefined;
    if (box && btn) box.scrollTo({ left: btn.offsetLeft - box.clientWidth / 2 + btn.clientWidth / 2, behavior: 'smooth' });
  }, [i]);

  const go = (n: number) => {
    setI(n);
    setElapsed(0);
    setRun((r) => r + 1);
  };

  const s = scenes[i];
  const paused = !playing || !visible;

  return (
    <div ref={ref} className={`fx ${paused ? 'is-paused' : ''}`}>
      <div className="fx-window glass-panel">
        <div className="fx-top">
          <span className="pv-dots"><i /><i /><i /></span>
          <span className="fx-app">Navirax Flow</span>
          <span className="fx-crumb">Lending / Retail Loans / {s.title}</span>
          <span className="pv-pill">Illustrative demo · sample data</span>
        </div>
        <div className="fx-stage" key={run}>
          <span className="sr-only">
            Chapter {i + 1} of {scenes.length}: {s.title}. {s.caption}
          </span>
          <div className="fx-scene" aria-hidden="true">{renderScene(s.id)}</div>
        </div>
        <div className="fx-caption">
          <span className="fx-step">{String(i + 1).padStart(2, '0')}<small>/{String(scenes.length).padStart(2, '0')}</small></span>
          <p>
            <strong>{s.title}.</strong> {s.caption}
          </p>
        </div>
        <div className="fx-prog" aria-hidden="true">
          {scenes.map((sc, n) => (
            <span key={sc.id}>
              <i style={{ width: n < i ? '100%' : n === i ? `${(elapsed / SCENE_MS) * 100}%` : '0%' }} />
            </span>
          ))}
        </div>
      </div>

      <div className="fx-controls">
        <button type="button" className="fx-play" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause demo' : 'Play demo'}>
          {playing ? '❚❚' : '▶'}
        </button>
        <div ref={chaptersRef} className="fx-chapters" role="group" aria-label="Demo chapters">
          {scenes.map((sc, n) => (
            <button key={sc.id} type="button" className={n === i ? 'is-active' : ''} aria-pressed={n === i} onClick={() => go(n)}>
              <Icon name={sc.icon} size={15} />
              <span>{sc.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
