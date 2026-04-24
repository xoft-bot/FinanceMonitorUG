import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput,
  StyleSheet, StatusBar, Alert, Modal, KeyboardAvoidingView, Platform
} from 'react-native';

// ─── THEME ───────────────────────────────────────────────────────────────────
const C = {
  bg: '#0A0E1A',
  card: '#111827',
  card2: '#1A2235',
  border: '#1E2D45',
  accent: '#00C896',
  accentDim: '#00C89622',
  warn: '#F59E0B',
  danger: '#EF4444',
  dangerDim: '#EF444422',
  text: '#F0F4FF',
  muted: '#6B7A99',
  white: '#FFFFFF',
  mtn: '#FFCC00',
  airtel: '#E4003A',
};

// ─── SAMPLE DATA ─────────────────────────────────────────────────────────────
const INITIAL_LOANS = [
  { id: 1, name: 'Timothy', total: 2800000, paid: 100000, weekly: 200000, due: 'Weekly', color: C.danger, note: 'In arrears' },
  { id: 2, name: 'Pearl Bank (MTN)', total: 115000, paid: 0, weekly: null, due: '02 May 2026', color: C.warn, note: '9% interest' },
  { id: 3, name: 'MoKash Overdraft', total: 25000, paid: 0, weekly: null, due: 'Rolling', color: C.muted, note: 'Auto-savings' },
];

const INITIAL_TRANSACTIONS = [
  { id: 1, type: 'in', source: 'Pegasus Technologies', amount: 476000, account: 'MTN', date: '23 Apr', category: 'Salary' },
  { id: 2, type: 'in', source: 'Ivan (Interswitch)', amount: 804000, account: 'Airtel', date: '22 Apr', category: 'Service' },
  { id: 3, type: 'out', source: 'Timothy Loan', amount: 200000, account: 'MTN', date: '21 Apr', category: 'Loan' },
  { id: 4, type: 'out', source: 'Tracy Nakandi', amount: 50000, account: 'MTN', date: '20 Apr', category: 'Personal' },
  { id: 5, type: 'in', source: 'Debbie (Sister)', amount: 200000, account: 'MTN', date: '13 Apr', category: 'Service' },
  { id: 6, type: 'out', source: 'Document Bank', amount: 100000, account: 'MTN', date: '10 Apr', category: 'Investment' },
  { id: 7, type: 'out', source: 'Faras Technologies', amount: 33000, account: 'Airtel', date: '09 Apr', category: 'Transport' },
  { id: 8, type: 'out', source: 'Cohen Nimusiima', amount: 60000, account: 'MTN', date: '08 Apr', category: 'Household' },
];

const ROY_PHASE2 = [
  { date: '19 Jan', gbp: 16, ugx: 75712, note: 'P1 spill' },
  { date: '23 Jan', gbp: 25, ugx: 118947, note: '' },
  { date: '26 Jan', gbp: 101, ugx: 480034, note: '' },
  { date: '06 Feb', gbp: 101, ugx: 479839, note: '' },
  { date: '13 Feb', gbp: 101, ugx: 476192, note: '' },
  { date: '28 Feb', gbp: 101, ugx: 479358, note: '' },
  { date: 'Mar', gbp: 100, ugx: 479385, note: '' },
  { date: '28 Mar', gbp: 106, ugx: 502096, note: 'High rate' },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const fmt = (n) => 'UGX ' + n.toLocaleString();
const pct = (paid, total) => Math.min(100, Math.round((paid / total) * 100));

// ─── COMPONENTS ──────────────────────────────────────────────────────────────
const Card = ({ children, style }) => (
  <View style={[styles.card, style]}>{children}</View>
);

const Badge = ({ label, color }) => (
  <View style={[styles.badge, { backgroundColor: color + '33', borderColor: color + '66' }]}>
    <Text style={[styles.badgeText, { color }]}>{label}</Text>
  </View>
);

const ProgressBar = ({ value, color = C.accent }) => (
  <View style={styles.progressBg}>
    <View style={[styles.progressFill, { width: `${value}%`, backgroundColor: color }]} />
  </View>
);

// ─── TAB: DASHBOARD ──────────────────────────────────────────────────────────
function Dashboard() {
  const mtn = 153980;
  const airtel = 506509;
  const totalLoans = INITIAL_LOANS.reduce((s, l) => s + (l.total - l.paid), 0);

  return (
    <ScrollView style={styles.tab} showsVerticalScrollIndicator={false}>
      {/* Balances */}
      <Text style={styles.sectionLabel}>BALANCES · 23 APR 2026</Text>
      <View style={styles.row}>
        <Card style={[styles.flex1, { marginRight: 8, borderColor: C.mtn + '44' }]}>
          <Text style={[styles.accountLabel, { color: C.mtn }]}>MTN MoMo</Text>
          <Text style={styles.balanceAmt}>{fmt(mtn)}</Text>
        </Card>
        <Card style={[styles.flex1, { borderColor: C.airtel + '44' }]}>
          <Text style={[styles.accountLabel, { color: C.airtel }]}>Airtel Money</Text>
          <Text style={styles.balanceAmt}>{fmt(airtel)}</Text>
        </Card>
      </View>
      <Card style={{ marginBottom: 8, borderColor: C.accent + '44' }}>
        <Text style={styles.accountLabel}>Combined</Text>
        <Text style={[styles.balanceAmt, { color: C.accent, fontSize: 26 }]}>{fmt(mtn + airtel)}</Text>
      </Card>

      {/* Net Position */}
      <Text style={styles.sectionLabel}>NET POSITION</Text>
      <Card style={{ borderColor: C.danger + '44', marginBottom: 8 }}>
        <View style={styles.row}>
          <View style={styles.flex1}>
            <Text style={styles.muted}>Cash</Text>
            <Text style={[styles.bigNum, { color: C.accent }]}>{fmt(mtn + airtel)}</Text>
          </View>
          <View style={styles.flex1}>
            <Text style={styles.muted}>Total Debt</Text>
            <Text style={[styles.bigNum, { color: C.danger }]}>-{fmt(totalLoans)}</Text>
          </View>
        </View>
        <View style={styles.divider} />
        <Text style={styles.muted}>Net</Text>
        <Text style={[styles.bigNum, { color: C.danger, fontSize: 22 }]}>
          {fmt(mtn + airtel - totalLoans)}
        </Text>
      </Card>

      {/* Monthly Summary */}
      <Text style={styles.sectionLabel}>MONTHLY FLOW</Text>
      {[
        { m: 'Apr 2026', status: '✅ Positive', color: C.accent },
        { m: 'Mar 2026', status: '✅ Ivan cleared 5 loans', color: C.accent },
        { m: 'Feb 2026', status: '+UGX 154,618', color: C.accent },
        { m: 'Jan 2026', status: '+UGX 504,957', color: C.accent },
        { m: 'Dec 2025', status: '-UGX 1,407,773 🔴', color: C.danger },
      ].map((r, i) => (
        <Card key={i} style={{ marginBottom: 6 }}>
          <View style={styles.rowBetween}>
            <Text style={styles.bodyText}>{r.m}</Text>
            <Text style={{ color: r.color, fontWeight: '600' }}>{r.status}</Text>
          </View>
        </Card>
      ))}

      {/* Receivables */}
      <Text style={styles.sectionLabel}>MONEY OWED TO YOU</Text>
      <Card style={{ borderColor: C.accent + '44' }}>
        <View style={styles.rowBetween}>
          <Text style={styles.bodyText}>Roy Mbahira (Phase 2)</Text>
          <Text style={{ color: C.accent, fontWeight: '700' }}>£609 (~UGX 2,880,570)</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.rowBetween}>
          <Text style={styles.bodyText}>Winnie Namara</Text>
          <Text style={{ color: C.warn, fontWeight: '700' }}>UGX 90,000</Text>
        </View>
      </Card>
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

// ─── TAB: TRANSACTIONS ───────────────────────────────────────────────────────
function Transactions() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [txns, setTxns] = useState(INITIAL_TRANSACTIONS);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ source: '', amount: '', type: 'in', account: 'MTN', category: 'Other' });

  const filtered = txns.filter(t => {
    const matchSearch = t.source.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || t.type === filter;
    return matchSearch && matchFilter;
  });

  const addTxn = () => {
    if (!form.source || !form.amount) return Alert.alert('Fill all fields');
    setTxns([{ id: Date.now(), ...form, amount: parseInt(form.amount), date: 'Today' }, ...txns]);
    setShowAdd(false);
    setForm({ source: '', amount: '', type: 'in', account: 'MTN', category: 'Other' });
  };

  return (
    <View style={styles.tab}>
      <View style={styles.searchRow}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search transactions..."
          placeholderTextColor={C.muted}
          value={search}
          onChangeText={setSearch}
        />
        <TouchableOpacity style={styles.addBtn} onPress={() => setShowAdd(true)}>
          <Text style={{ color: C.bg, fontWeight: '700', fontSize: 18 }}>+</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filterRow}>
        {['all', 'in', 'out'].map(f => (
          <TouchableOpacity key={f} style={[styles.filterBtn, filter === f && styles.filterBtnActive]} onPress={() => setFilter(f)}>
            <Text style={[styles.filterText, filter === f && { color: C.bg }]}>{f.toUpperCase()}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {filtered.map(t => (
          <Card key={t.id} style={{ marginBottom: 6 }}>
            <View style={styles.rowBetween}>
              <View style={styles.flex1}>
                <Text style={styles.bodyText}>{t.source}</Text>
                <Text style={styles.muted}>{t.date} · {t.account} · {t.category}</Text>
              </View>
              <Text style={{ color: t.type === 'in' ? C.accent : C.danger, fontWeight: '700', fontSize: 15 }}>
                {t.type === 'in' ? '+' : '-'}{fmt(t.amount)}
              </Text>
            </View>
          </Card>
        ))}
        <View style={{ height: 20 }} />
      </ScrollView>

      {/* Add Modal */}
      <Modal visible={showAdd} transparent animationType="slide">
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Add Transaction</Text>
            <TextInput style={styles.input} placeholder="Source / Description" placeholderTextColor={C.muted}
              value={form.source} onChangeText={v => setForm({ ...form, source: v })} />
            <TextInput style={styles.input} placeholder="Amount (UGX)" placeholderTextColor={C.muted}
              keyboardType="numeric" value={form.amount} onChangeText={v => setForm({ ...form, amount: v })} />
            <View style={styles.row}>
              {['in', 'out'].map(t => (
                <TouchableOpacity key={t} style={[styles.toggleBtn, form.type === t && { backgroundColor: t === 'in' ? C.accent : C.danger }]}
                  onPress={() => setForm({ ...form, type: t })}>
                  <Text style={{ color: form.type === t ? C.bg : C.muted, fontWeight: '600' }}>{t.toUpperCase()}</Text>
                </TouchableOpacity>
              ))}
              {['MTN', 'Airtel'].map(a => (
                <TouchableOpacity key={a} style={[styles.toggleBtn, form.account === a && { backgroundColor: C.warn }]}
                  onPress={() => setForm({ ...form, account: a })}>
                  <Text style={{ color: form.account === a ? C.bg : C.muted, fontWeight: '600' }}>{a}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.row}>
              <TouchableOpacity style={[styles.modalBtn, { backgroundColor: C.accent }]} onPress={addTxn}>
                <Text style={{ color: C.bg, fontWeight: '700' }}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalBtn, { backgroundColor: C.card2 }]} onPress={() => setShowAdd(false)}>
                <Text style={{ color: C.muted }}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

// ─── TAB: SMS SCANNER ────────────────────────────────────────────────────────
function Scanner() {
  const [sms, setSms] = useState('');
  const [result, setResult] = useState(null);

  const parse = () => {
    if (!sms) return;
    const lower = sms.toLowerCase();
    let type = lower.includes('received') || lower.includes('deposited') || lower.includes('paid to you') ? 'in' : 'out';
    let account = lower.includes('mtn') || lower.includes('momo') ? 'MTN MoMo' :
      lower.includes('airtel') ? 'Airtel Money' :
        lower.includes('stanbic') ? 'Stanbic Bank' :
          lower.includes('dfcu') ? 'DFCU Bank' : 'Unknown';
    const amtMatch = sms.match(/UGX\s?([\d,]+)/i) || sms.match(/([\d,]+)\s?UGX/i);
    const amount = amtMatch ? parseInt(amtMatch[1].replace(/,/g, '')) : 0;
    const category = lower.includes('loan') || lower.includes('repay') ? 'Loan' :
      lower.includes('salary') || lower.includes('pegasus') ? 'Salary' :
        lower.includes('airtime') || lower.includes('bundle') ? 'Airtime' :
          lower.includes('transfer') ? 'Transfer' : 'Other';
    setResult({ type, account, amount, category });
  };

  return (
    <ScrollView style={styles.tab} keyboardShouldPersistTaps="handled">
      <Text style={styles.sectionLabel}>PASTE SMS BELOW</Text>
      <Card>
        <TextInput
          style={[styles.input, { height: 120, textAlignVertical: 'top' }]}
          placeholder="Paste any bank/mobile money SMS here..."
          placeholderTextColor={C.muted}
          multiline
          value={sms}
          onChangeText={setSms}
        />
        <TouchableOpacity style={styles.scanBtn} onPress={parse}>
          <Text style={{ color: C.bg, fontWeight: '700', fontSize: 16 }}>🔍 Parse SMS</Text>
        </TouchableOpacity>
      </Card>

      {result && (
        <>
          <Text style={styles.sectionLabel}>DETECTED</Text>
          <Card style={{ borderColor: result.type === 'in' ? C.accent + '66' : C.danger + '66' }}>
            <View style={styles.rowBetween}>
              <Text style={styles.muted}>Type</Text>
              <Badge label={result.type === 'in' ? '📥 MONEY IN' : '📤 MONEY OUT'} color={result.type === 'in' ? C.accent : C.danger} />
            </View>
            <View style={styles.divider} />
            <View style={styles.rowBetween}>
              <Text style={styles.muted}>Account</Text>
              <Text style={styles.bodyText}>{result.account}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.rowBetween}>
              <Text style={styles.muted}>Amount</Text>
              <Text style={[styles.bigNum, { color: result.type === 'in' ? C.accent : C.danger }]}>{fmt(result.amount)}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.rowBetween}>
              <Text style={styles.muted}>Category</Text>
              <Badge label={result.category} color={C.warn} />
            </View>
          </Card>
        </>
      )}

      <Text style={styles.sectionLabel}>SUPPORTED BANKS</Text>
      <Card>
        {['MTN MoMo', 'Airtel Money', 'DFCU Bank', 'Stanbic Bank', 'KCB Bank', 'Pearl Bank / HFB', 'NCBA Bank', 'SACCO / MFI'].map((b, i) => (
          <Text key={i} style={[styles.bodyText, { marginBottom: 4 }]}>• {b}</Text>
        ))}
      </Card>
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

// ─── TAB: LOANS ──────────────────────────────────────────────────────────────
function Loans() {
  const [loans, setLoans] = useState(INITIAL_LOANS);
  const [selected, setSelected] = useState(null);
  const [payAmount, setPayAmount] = useState('');

  const recordPayment = () => {
    const amt = parseInt(payAmount);
    if (!amt || amt <= 0) return Alert.alert('Enter a valid amount');
    setLoans(loans.map(l => l.id === selected ? { ...l, paid: Math.min(l.total, l.paid + amt) } : l));
    setSelected(null);
    setPayAmount('');
    Alert.alert('✅ Payment recorded!');
  };

  const cleared = [
    'Jumoworld (full)', 'Kwasa Kwasa', 'HFB loans', 'Neria Natuhwera (200K)',
    'Pearl Bank Xtra Cash (37,060)', 'School fees (201,050)', 'Wewole',
  ];

  return (
    <ScrollView style={styles.tab} showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionLabel}>ACTIVE LOANS</Text>
      {loans.map(l => {
        const remaining = l.total - l.paid;
        const progress = pct(l.paid, l.total);
        return (
          <Card key={l.id} style={{ marginBottom: 10, borderColor: l.color + '44' }}>
            <View style={styles.rowBetween}>
              <Text style={[styles.bodyText, { fontWeight: '700' }]}>{l.name}</Text>
              <Badge label={l.note} color={l.color} />
            </View>
            <View style={styles.divider} />
            <View style={styles.rowBetween}>
              <Text style={styles.muted}>Remaining</Text>
              <Text style={[styles.bigNum, { color: l.color }]}>{fmt(remaining)}</Text>
            </View>
            <View style={styles.rowBetween}>
              <Text style={styles.muted}>Due</Text>
              <Text style={styles.bodyText}>{l.due}</Text>
            </View>
            <View style={{ marginTop: 8 }}>
              <ProgressBar value={progress} color={l.color} />
              <Text style={[styles.muted, { marginTop: 4 }]}>{progress}% paid · {fmt(l.paid)} of {fmt(l.total)}</Text>
            </View>
            <TouchableOpacity style={[styles.payBtn, { borderColor: l.color }]} onPress={() => setSelected(l.id)}>
              <Text style={{ color: l.color, fontWeight: '600' }}>Record Payment</Text>
            </TouchableOpacity>
          </Card>
        );
      })}

      {selected && (
        <Card style={{ borderColor: C.accent + '66', marginBottom: 10 }}>
          <Text style={[styles.bodyText, { marginBottom: 8 }]}>
            Recording payment for: <Text style={{ color: C.accent }}>{loans.find(l => l.id === selected)?.name}</Text>
          </Text>
          <TextInput style={styles.input} placeholder="Amount paid (UGX)" placeholderTextColor={C.muted}
            keyboardType="numeric" value={payAmount} onChangeText={setPayAmount} />
          <View style={styles.row}>
            <TouchableOpacity style={[styles.modalBtn, { backgroundColor: C.accent }]} onPress={recordPayment}>
              <Text style={{ color: C.bg, fontWeight: '700' }}>Confirm</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.modalBtn, { backgroundColor: C.card2 }]} onPress={() => setSelected(null)}>
              <Text style={{ color: C.muted }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </Card>
      )}

      <Text style={styles.sectionLabel}>CLEARED APR 2026 ✅</Text>
      <Card>
        {cleared.map((c, i) => (
          <Text key={i} style={[styles.bodyText, { color: C.accent, marginBottom: 4 }]}>✓ {c}</Text>
        ))}
      </Card>
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

// ─── TAB: ROY ────────────────────────────────────────────────────────────────
function Roy() {
  const totalPaid = ROY_PHASE2.reduce((s, r) => s + r.gbp, 0);
  const agreedTotal = 1260;
  const outstanding = agreedTotal - totalPaid;
  const ugxOutstanding = outstanding * 4730;

  return (
    <ScrollView style={styles.tab} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <Card style={{ borderColor: '#4F46E5' + '66', marginBottom: 8 }}>
        <Text style={[styles.bodyText, { fontWeight: '700', fontSize: 16 }]}>🇬🇧 Roy Mbahira</Text>
        <Text style={styles.muted}>Reg: HABC4271333 · Tutor: Robyn Jennings</Text>
        <Text style={styles.muted}>Level 3 Diploma — Residential Childcare (England)</Text>
        <View style={styles.divider} />
        <View style={styles.rowBetween}>
          <Text style={styles.muted}>Last payment</Text>
          <Text style={[styles.bodyText, { color: C.warn }]}>28 Mar 2026 — 26 days ago ⚠️</Text>
        </View>
      </Card>

      {/* Phase 1 */}
      <Text style={styles.sectionLabel}>PHASE 1 (EV#4–18) · £730 AGREED</Text>
      <Card style={{ borderColor: C.accent + '44', marginBottom: 8 }}>
        <View style={styles.rowBetween}>
          <Text style={styles.bodyText}>Total Received</Text>
          <Text style={[styles.bigNum, { color: C.accent }]}>£746 ✅</Text>
        </View>
        <Text style={[styles.muted, { marginTop: 4 }]}>UGX 3,528,329 · FULLY CLEARED</Text>
      </Card>

      {/* Phase 2 */}
      <Text style={styles.sectionLabel}>PHASE 2 (UNITS 9–19) · £1,260 AGREED</Text>
      <Card style={{ marginBottom: 8 }}>
        <View style={styles.rowBetween}>
          <Text style={styles.muted}>Total Paid</Text>
          <Text style={[styles.bodyText, { color: C.accent }]}>£{totalPaid}</Text>
        </View>
        <View style={styles.rowBetween}>
          <Text style={styles.muted}>Outstanding (£120/unit)</Text>
          <Text style={[styles.bodyText, { color: C.danger }]}>£{outstanding} (~{fmt(ugxOutstanding)})</Text>
        </View>
        <View style={styles.rowBetween}>
          <Text style={styles.muted}>Outstanding (£100/unit)</Text>
          <Text style={[styles.bodyText, { color: C.warn }]}>£399 (~{fmt(399 * 4730)})</Text>
        </View>
        <ProgressBar value={pct(totalPaid, agreedTotal)} color={'#4F46E5'} />
        <Text style={[styles.muted, { marginTop: 4 }]}>{pct(totalPaid, agreedTotal)}% paid</Text>
      </Card>

      {/* Payment log */}
      <Text style={styles.sectionLabel}>PAYMENT LOG</Text>
      {ROY_PHASE2.map((r, i) => (
        <Card key={i} style={{ marginBottom: 6 }}>
          <View style={styles.rowBetween}>
            <Text style={styles.bodyText}>{r.date} {r.note ? `· ${r.note}` : ''}</Text>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={{ color: C.accent, fontWeight: '700' }}>£{r.gbp}</Text>
              <Text style={styles.muted}>{fmt(r.ugx)}</Text>
            </View>
          </View>
        </Card>
      ))}

      {/* Talking points */}
      <Text style={styles.sectionLabel}>TALKING POINTS FOR VISIT</Text>
      <Card style={{ borderColor: C.warn + '44' }}>
        {[
          'Last payment was 28 Mar — over 3 weeks ago',
          'Phase 2 agreed at £1,260 total (£120/unit × 10.5 units)',
          'You have received £651 so far',
          'Balance due: £609 at agreed rate OR £399 at favour rate',
          'Remind: Pegasus Technologies sends payments on MTN MoMo',
          'Exchange rate ~UGX 4,730/£',
        ].map((p, i) => (
          <Text key={i} style={[styles.bodyText, { marginBottom: 6, color: C.warn }]}>• {p}</Text>
        ))}
      </Card>
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
const TABS = [
  { key: 'dashboard', label: '📊', title: 'Dashboard' },
  { key: 'transactions', label: '📋', title: 'Transactions' },
  { key: 'scanner', label: '📩', title: 'Scanner' },
  { key: 'loans', label: '💰', title: 'Loans' },
  { key: 'roy', label: '🇬🇧', title: 'Roy' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderTab = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'transactions': return <Transactions />;
      case 'scanner': return <Scanner />;
      case 'loans': return <Loans />;
      case 'roy': return <Roy />;
    }
  };

  const currentTab = TABS.find(t => t.key === activeTab);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>FinanceMonitor UG</Text>
        <Text style={styles.headerSub}>{currentTab.title}</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {renderTab()}
      </View>

      {/* Bottom Nav */}
      <View style={styles.navbar}>
        {TABS.map(t => (
          <TouchableOpacity key={t.key} style={styles.navItem} onPress={() => setActiveTab(t.key)}>
            <Text style={styles.navIcon}>{t.label}</Text>
            <Text style={[styles.navLabel, activeTab === t.key && { color: C.accent }]}>{t.title}</Text>
            {activeTab === t.key && <View style={styles.navDot} />}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

// ─── STYLES ──────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: { paddingTop: 50, paddingBottom: 12, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: C.border },
  headerTitle: { color: C.accent, fontSize: 18, fontWeight: '800', letterSpacing: 1 },
  headerSub: { color: C.muted, fontSize: 12, marginTop: 2 },
  content: { flex: 1 },
  tab: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  navbar: { flexDirection: 'row', backgroundColor: C.card, borderTopWidth: 1, borderTopColor: C.border, paddingBottom: 20, paddingTop: 8 },
  navItem: { flex: 1, alignItems: 'center' },
  navIcon: { fontSize: 20 },
  navLabel: { fontSize: 10, color: C.muted, marginTop: 2 },
  navDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: C.accent, marginTop: 2 },

  card: { backgroundColor: C.card, borderRadius: 12, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: C.border },
  badge: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, borderWidth: 1 },
  badgeText: { fontSize: 11, fontWeight: '600' },
  progressBg: { height: 6, backgroundColor: C.border, borderRadius: 3, marginTop: 6 },
  progressFill: { height: 6, borderRadius: 3 },

  sectionLabel: { color: C.muted, fontSize: 11, fontWeight: '700', letterSpacing: 1.5, marginBottom: 8, marginTop: 4 },
  bodyText: { color: C.text, fontSize: 14 },
  muted: { color: C.muted, fontSize: 12 },
  bigNum: { color: C.text, fontSize: 18, fontWeight: '700' },
  accountLabel: { color: C.muted, fontSize: 11, fontWeight: '600', marginBottom: 4 },
  balanceAmt: { color: C.text, fontSize: 18, fontWeight: '800' },
  divider: { height: 1, backgroundColor: C.border, marginVertical: 8 },

  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  flex1: { flex: 1 },

  searchRow: { flexDirection: 'row', marginBottom: 10, gap: 8 },
  searchInput: { flex: 1, backgroundColor: C.card, color: C.text, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1, borderColor: C.border, fontSize: 14 },
  addBtn: { backgroundColor: C.accent, borderRadius: 10, width: 44, alignItems: 'center', justifyContent: 'center' },
  filterRow: { flexDirection: 'row', marginBottom: 10, gap: 8 },
  filterBtn: { flex: 1, paddingVertical: 8, borderRadius: 8, backgroundColor: C.card, borderWidth: 1, borderColor: C.border, alignItems: 'center' },
  filterBtnActive: { backgroundColor: C.accent, borderColor: C.accent },
  filterText: { color: C.muted, fontSize: 12, fontWeight: '600' },

  input: { backgroundColor: C.card2, color: C.text, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 10, borderWidth: 1, borderColor: C.border, fontSize: 14 },
  toggleBtn: { flex: 1, paddingVertical: 8, borderRadius: 8, backgroundColor: C.card2, alignItems: 'center', borderWidth: 1, borderColor: C.border },
  scanBtn: { backgroundColor: C.accent, borderRadius: 8, paddingVertical: 12, alignItems: 'center', marginTop: 4 },
  payBtn: { marginTop: 10, borderWidth: 1, borderRadius: 8, paddingVertical: 8, alignItems: 'center' },

  modalOverlay: { flex: 1, backgroundColor: '#000000AA', justifyContent: 'flex-end' },
  modalBox: { backgroundColor: C.card, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20 },
  modalTitle: { color: C.text, fontSize: 16, fontWeight: '700', marginBottom: 14 },
  modalBtn: { flex: 1, paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
});
