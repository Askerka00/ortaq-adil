import { useMemo, useState } from 'react';
import {
  Scale,
  Home,
  Briefcase,
  ShoppingBag,
  AlertOctagon,
  Sparkles,
  Copy,
  Check,
  Printer,
  ExternalLink,
  Clock,
  ShieldCheck,
  Building2,
  FileText,
  ArrowRight,
} from 'lucide-react';
import {
  ALMATY_DISTRICTS,
  buildLegalPack,
  CaseCategory,
  CaseInput,
  DocLang,
  SITUATIONS,
} from './data/legalEngine';

const CATEGORY_ICONS: Record<CaseCategory, JSX.Element> = {
  deposit: <Home size={18} />,
  salary: <Briefcase size={18} />,
  refund: <ShoppingBag size={18} />,
  realtor: <AlertOctagon size={18} />,
};

export function App() {
  const initialPreset = SITUATIONS[0];

  const [form, setForm] = useState<CaseInput>({
    category: initialPreset.id,
    studentName: initialPreset.example.studentName,
    opponentName: initialPreset.example.opponentName,
    amount: initialPreset.example.amount,
    districtId: initialPreset.example.districtId,
    story: initialPreset.example.story,
  });

  const [docLang, setDocLang] = useState<DocLang>('ru');
  const [rightTab, setRightTab] = useState<'claim' | 'eotinish'>('claim');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedWa, setCopiedWa] = useState(false);
  const [copiedOtinish, setCopiedOtinish] = useState(false);

  const pack = useMemo(() => buildLegalPack(form), [form]);

  const handleSelectSituation = (catId: CaseCategory) => {
    const preset = SITUATIONS.find((s) => s.id === catId);
    if (!preset) return;
    setForm({
      category: catId,
      studentName: preset.example.studentName,
      opponentName: preset.example.opponentName,
      amount: preset.example.amount,
      districtId: preset.example.districtId,
      story: preset.example.story,
    });
  };

  const handleGeneratePulse = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
    }, 450);
  };

  const copyWhatsApp = () => {
    const text = docLang === 'ru' ? pack.whatsappTextRu : pack.whatsappTextKz;
    navigator.clipboard.writeText(text);
    setCopiedWa(true);
    setTimeout(() => setCopiedWa(false), 2000);
  };

  const copyEOtinish = () => {
    const text = docLang === 'ru' ? pack.eOtinishTextRu : pack.eOtinishTextKz;
    navigator.clipboard.writeText(text);
    setCopiedOtinish(true);
    setTimeout(() => setCopiedOtinish(false), 2000);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header
        style={{
          height: 64,
          background: 'var(--bg-surface)',
          borderBottom: '1px solid var(--border-hairline)',
          padding: '0 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 9,
              background: 'var(--accent-blue)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Scale size={19} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                }}
              >
                Adil
              </span>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  padding: '2px 8px',
                  borderRadius: 99,
                  background: 'var(--accent-blue-soft)',
                  color: 'var(--accent-blue)',
                }}
              >
                ORTAQ Право
              </span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
              Возврат денег и защита прав студента в РК за 60 секунд
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              fontWeight: 500,
              color: 'var(--accent-emerald)',
              background: 'var(--accent-emerald-soft)',
              padding: '6px 12px',
              borderRadius: 99,
            }}
          >
            <ShieldCheck size={15} />
            Законы РК · Без юриста · Бесплатно
          </div>
        </div>
      </header>

      {/* Main Two-Column Workspace */}
      <main
        style={{
          maxWidth: 1380,
          width: '100%',
          margin: '0 auto',
          padding: '24px 28px 40px',
          display: 'grid',
          gridTemplateColumns: 'minmax(420px, 500px) 1fr',
          gap: 24,
          alignItems: 'start',
        }}
      >
        {/* LEFT COLUMN: 3-Step Simple Builder */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Step 1: Situation Cards */}
          <div
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-hairline)',
              borderRadius: 14,
              padding: 18,
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: 'var(--ink-primary)' }}>
              1. Выберите вашу ситуацию
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {SITUATIONS.map((sit) => {
                const active = form.category === sit.id;
                return (
                  <button
                    key={sit.id}
                    type="button"
                    onClick={() => handleSelectSituation(sit.id)}
                    style={{
                      textAlign: 'left',
                      padding: 12,
                      borderRadius: 10,
                      border: `1.5px solid ${active ? 'var(--accent-blue)' : 'var(--border-hairline)'}`,
                      background: active ? 'var(--accent-blue-soft)' : 'var(--bg-surface)',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        color: active ? 'var(--accent-blue)' : 'var(--ink-secondary)',
                      }}
                    >
                      {CATEGORY_ICONS[sit.id]}
                      <span style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--ink-muted)' }}>
                        {sit.avgSum}
                      </span>
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3, color: 'var(--ink-primary)' }}>
                      {sit.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Simple Story & Details */}
          <div
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-hairline)',
              borderRadius: 14,
              padding: 18,
              boxShadow: 'var(--shadow-card)',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-primary)' }}>
              2. Опишите ситуацию своими словами
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div>
                <label style={labelStyle}>Сумма возврата (₸)</label>
                <input
                  type="text"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  placeholder="100000"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Район г. Алматы</label>
                <select
                  value={form.districtId}
                  onChange={(e) => setForm({ ...form, districtId: e.target.value })}
                  style={inputStyle}
                >
                  {ALMATY_DISTRICTS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.nameRu}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div>
                <label style={labelStyle}>Ваше имя / ФИО</label>
                <input
                  type="text"
                  value={form.studentName}
                  onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                  placeholder="Ерасыл Касымов"
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Кому предъявляем</label>
                <input
                  type="text"
                  value={form.opponentName}
                  onChange={(e) => setForm({ ...form, opponentName: e.target.value })}
                  placeholder="Хозяин квартиры / ИП"
                  style={inputStyle}
                />
              </div>
            </div>

            <div>
              <label style={labelStyle}>Что случилось (без юридических терминов)</label>
              <textarea
                rows={4}
                value={form.story}
                onChange={(e) => setForm({ ...form, story: e.target.value })}
                placeholder="Например: работал 2 недели без договора, обещали 90 000 тг, но кинули в ЧС..."
                style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.5 }}
              />
            </div>

            <button
              type="button"
              onClick={handleGeneratePulse}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                width: '100%',
                padding: '12px 16px',
                borderRadius: 10,
                border: 'none',
                background: 'var(--accent-blue)',
                color: '#fff',
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'background 0.15s',
              }}
            >
              <Sparkles size={16} />
              {isGenerating ? 'Подбираем статьи законов РК…' : 'Сформировать боевой пакет'}
            </button>
          </div>
        </section>

        {/* RIGHT COLUMN: Live Legal Document + e-Otinish */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Top Action Bar */}
          <div
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-hairline)',
              borderRadius: 12,
              padding: '10px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              boxShadow: 'var(--shadow-card)',
            }}
          >
            {/* Tabs: Claim vs e-Otinish */}
            <div
              style={{
                display: 'flex',
                gap: 4,
                background: 'var(--bg-subtle)',
                padding: 4,
                borderRadius: 9,
              }}
            >
              <button
                type="button"
                onClick={() => setRightTab('claim')}
                style={tabBtnStyle(rightTab === 'claim')}
              >
                <FileText size={14} />
                1. Претензия (WhatsApp + PDF)
              </button>
              <button
                type="button"
                onClick={() => setRightTab('eotinish')}
                style={tabBtnStyle(rightTab === 'eotinish')}
              >
                <Building2 size={14} />
                2. Если не вернут (e-Otinish)
              </button>
            </div>

            {/* Language & Export */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  display: 'flex',
                  border: '1px solid var(--border-hairline)',
                  borderRadius: 8,
                  overflow: 'hidden',
                }}
              >
                {(['ru', 'kz'] as DocLang[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setDocLang(lang)}
                    style={{
                      padding: '6px 10px',
                      border: 'none',
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: 'pointer',
                      background: docLang === lang ? 'var(--ink-primary)' : 'var(--bg-surface)',
                      color: docLang === lang ? '#fff' : 'var(--ink-secondary)',
                    }}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>

              {rightTab === 'claim' && (
                <>
                  <button type="button" onClick={copyWhatsApp} style={secondaryBtnStyle}>
                    {copiedWa ? <Check size={14} color="var(--accent-emerald)" /> : <Copy size={14} />}
                    {copiedWa ? 'Скопировано' : 'Текст в WhatsApp'}
                  </button>
                  <button type="button" onClick={() => window.print()} style={primarySmallBtnStyle}>
                    <Printer size={14} />
                    Скачать PDF
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Content Area */}
          {rightTab === 'claim' ? (
            <div
              id="legal-paper"
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-hairline)',
                borderRadius: 12,
                padding: '36px 42px',
                boxShadow: 'var(--shadow-paper)',
                opacity: isGenerating ? 0.55 : 1,
                transition: 'opacity 0.2s ease',
              }}
            >
              {/* Status Strip inside paper */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: 18,
                  marginBottom: 22,
                  borderBottom: '2px solid var(--ink-primary)',
                  flexWrap: 'wrap',
                  gap: 10,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 20,
                      fontWeight: 700,
                      letterSpacing: '0.02em',
                    }}
                  >
                    {docLang === 'ru' ? pack.docTitleRu : pack.docTitleKz}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 2 }}>
                    {docLang === 'ru'
                      ? 'О досудебном урегулировании спора и возврате денежных средств'
                      : 'Дауды сотқа дейін реттеу және қаражатты қайтару туралы'}
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '6px 11px',
                    borderRadius: 8,
                    background: 'var(--accent-amber-soft)',
                    color: 'var(--accent-amber)',
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  <Clock size={14} />
                  {docLang === 'ru' ? 'Срок возврата: 72 часа' : 'Қайтару мерзімі: 72 сағат'}
                </div>
              </div>

              {/* Header Party Info */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 16,
                  marginBottom: 22,
                  fontSize: 13,
                  lineHeight: 1.5,
                }}
              >
                <div style={{ padding: 12, background: 'var(--bg-page)', borderRadius: 8 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)', marginBottom: 3 }}>
                    {docLang === 'ru' ? 'КОМУ:' : 'КІМГЕ:'}
                  </div>
                  <div style={{ fontWeight: 600 }}>{form.opponentName || 'Получатель'}</div>
                </div>
                <div style={{ padding: 12, background: 'var(--bg-page)', borderRadius: 8 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)', marginBottom: 3 }}>
                    {docLang === 'ru' ? 'ОТ КОГО:' : 'КІМНЕН:'}
                  </div>
                  <div style={{ fontWeight: 600 }}>{form.studentName || 'Заявитель'}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>
                    г. Алматы · {pack.dateStr}
                  </div>
                </div>
              </div>

              {/* Main Legal Body */}
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 14.5,
                  lineHeight: 1.72,
                  color: 'var(--ink-primary)',
                  whiteSpace: 'pre-line',
                  marginBottom: 24,
                }}
              >
                {docLang === 'ru' ? pack.claimBodyRu : pack.claimBodyKz}
              </div>

              {/* Highlighted Laws + Amount Footer */}
              <div
                style={{
                  borderTop: '1px solid var(--border-hairline)',
                  paddingTop: 18,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  flexWrap: 'wrap',
                  gap: 16,
                }}
              >
                <div style={{ maxWidth: 440 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)', marginBottom: 6 }}>
                    {docLang === 'ru' ? 'ПРИМЕНИМЫЕ НОРМЫ РК:' : 'ҚОЛДАНЫЛАТЫН ҚР НОРМАЛАРЫ:'}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {(docLang === 'ru' ? pack.lawsRu : pack.lawsKz).map((law, i) => (
                      <span
                        key={i}
                        style={{
                          fontSize: 11.5,
                          padding: '3px 8px',
                          borderRadius: 6,
                          background: 'var(--bg-subtle)',
                          color: 'var(--ink-secondary)',
                          fontWeight: 500,
                        }}
                      >
                        {law}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 11, color: 'var(--ink-muted)', fontWeight: 600 }}>
                    {docLang === 'ru' ? 'СУММА ТРЕБОВАНИЯ' : 'ТАЛАП СОМАСЫ'}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 22,
                      fontWeight: 700,
                      color: 'var(--accent-blue)',
                    }}
                  >
                    {pack.formattedAmount}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* TAB 2: e-Otinish Escalation */
            <div
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-hairline)',
                borderRadius: 12,
                padding: 24,
                boxShadow: 'var(--shadow-card)',
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
              }}
            >
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-blue)', marginBottom: 4 }}>
                  ШАГ 2 · ЕСЛИ ДЕНЬГИ НЕ ВЕРНУЛИ ЗА 72 ЧАСА
                </div>
                <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>
                  Готовое обращение в e-Otinish (без похода в ЦОН)
                </h2>
                <p style={{ fontSize: 13, color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
                  Мы определили точный государственный орган вашего района Алматы. Подача через e-Otinish бесплатная, занимает 2 минуты через ЭЦП или Kaspi/eGov Mobile.
                </p>
              </div>

              <div
                style={{
                  padding: 16,
                  borderRadius: 10,
                  background: 'var(--accent-blue-soft)',
                  border: '1px solid rgba(29, 78, 216, 0.2)',
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-blue)', marginBottom: 4 }}>
                  КУДА ПОДАВАТЬ (ВЫБРАНО ПО ВАШЕМУ РАЙОНУ):
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink-primary)' }}>
                  {docLang === 'ru' ? pack.eOtinishAgencyRu : pack.eOtinishAgencyKz}
                </div>
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                  }}
                >
                  <span style={{ fontSize: 13, fontWeight: 600 }}>Текст обращения (готов к вставке):</span>
                  <button type="button" onClick={copyEOtinish} style={secondaryBtnStyle}>
                    {copiedOtinish ? <Check size={14} color="var(--accent-emerald)" /> : <Copy size={14} />}
                    {copiedOtinish ? 'Скопировано!' : 'Скопировать текст'}
                  </button>
                </div>
                <div
                  style={{
                    padding: 16,
                    borderRadius: 10,
                    background: 'var(--bg-page)',
                    border: '1px solid var(--border-hairline)',
                    fontSize: 13.5,
                    lineHeight: 1.65,
                    color: 'var(--ink-primary)',
                  }}
                >
                  {docLang === 'ru' ? pack.eOtinishTextRu : pack.eOtinishTextKz}
                </div>
              </div>

              <div
                style={{
                  padding: 14,
                  borderRadius: 10,
                  background: 'var(--bg-page)',
                  border: '1px solid var(--border-hairline)',
                  fontSize: 12.5,
                  color: 'var(--ink-secondary)',
                  lineHeight: 1.6,
                }}
              >
                <strong>Что прикрепить к заявлению:</strong>
                <br />
                1. PDF-квитанцию перевода (Kaspi / Halyk), где видно ИИН или номер получателя.
                <br />
                2. Скриншоты переписки в WhatsApp / Instagram и отправленной досудебной претензии.
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <a
                  href="https://eotinish.kz/"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '11px 18px',
                    borderRadius: 10,
                    background: 'var(--ink-primary)',
                    color: '#fff',
                    textDecoration: 'none',
                    fontSize: 13.5,
                    fontWeight: 600,
                  }}
                >
                  Открыть портал eotinish.kz
                  <ExternalLink size={15} />
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 12,
  fontWeight: 600,
  color: 'var(--ink-secondary)',
  marginBottom: 5,
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '9px 12px',
  borderRadius: 8,
  border: '1px solid var(--border-strong)',
  background: 'var(--bg-surface)',
  fontSize: 13.5,
  outline: 'none',
};

const tabBtnStyle = (active: boolean): React.CSSProperties => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: '7px 12px',
  borderRadius: 7,
  border: 'none',
  fontSize: 12.5,
  fontWeight: active ? 600 : 500,
  background: active ? 'var(--bg-surface)' : 'transparent',
  color: active ? 'var(--ink-primary)' : 'var(--ink-secondary)',
  boxShadow: active ? '0 1px 2px rgba(15,23,42,0.06)' : 'none',
  cursor: 'pointer',
});

const secondaryBtnStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: '7px 12px',
  borderRadius: 8,
  border: '1px solid var(--border-strong)',
  background: 'var(--bg-surface)',
  fontSize: 12.5,
  fontWeight: 600,
  cursor: 'pointer',
};

const primarySmallBtnStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: '7px 13px',
  borderRadius: 8,
  border: 'none',
  background: 'var(--accent-blue)',
  color: '#fff',
  fontSize: 12.5,
  fontWeight: 600,
  cursor: 'pointer',
};

export default App;
