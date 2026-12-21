import { useState } from 'react';

const LAYERS = [
  {
    id: 'spreader',
    name: 'Heat Spreader (IHS)',
    material: 'Nickel-plated Copper',
    thickness: '1.2 mm',
    thermal: 'Low thermal resistance',
    note: 'ينقل الحرارة من الشريحة إلى المبرد الخارجي.',
  },
  {
    id: 'die',
    name: 'Compute Die / Chiplets',
    material: 'Silicon + TSV',
    thickness: '300 µm',
    thermal: 'High power density',
    note: 'يضم أنوية المعالجة والذاكرة المخبأة والروابط البينية.',
  },
  {
    id: 'interconnect',
    name: 'Metal Interconnects (BEOL)',
    material: 'Copper + Low-k Dielectrics',
    thickness: '6–12 µm',
    thermal: 'Moderate RC delay',
    note: 'شبكة الأسلاك الدقيقة لتوزيع الإشارات والطاقة.',
  },
  {
    id: 'transistors',
    name: 'FinFET / GAAFET Layer',
    material: 'High-k Metal Gate',
    thickness: '< 0.5 µm',
    thermal: 'Peak switching heat',
    note: 'الترانزستورات المنطقية التي تنفذ العمليات.',
  },
  {
    id: 'substrate',
    name: 'Silicon Substrate',
    material: 'Monocrystalline Si',
    thickness: '725 µm',
    thermal: 'Structural base',
    note: 'القاعدة الميكانيكية والحرارية للشريحة.',
  },
];

export default function App() {
  const [selectedId, setSelectedId] = useState('die');
  const [exploded, setExploded] = useState(true);
  const selected = LAYERS.find((l) => l.id === selectedId) || LAYERS[0];

  return (
    <main
      style={{
        fontFamily: 'system-ui, sans-serif',
        background: '#0b1020',
        color: '#e6edf7',
        minHeight: '100vh',
        padding: '24px',
      }}
    >
      <div style={{ maxWidth: 880, margin: '0 auto' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 28 }}>Kaslar</h1>
            <p style={{ margin: '4px 0 0', color: '#9fb0cc' }}>3D Chip Architecture & Layer Inspector</p>
          </div>
          <button
            onClick={() => setExploded((v) => !v)}
            style={{
              background: '#2563eb',
              color: '#fff',
              border: 0,
              borderRadius: 8,
              padding: '10px 16px',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            {exploded ? 'Compact Stack' : 'Explode Stack'}
          </button>
        </header>

        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 20,
            marginTop: 24,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: exploded ? 14 : 4 }}>
            {LAYERS.map((layer, idx) => {
              const active = layer.id === selected.id;
              return (
                <button
                  key={layer.id}
                  onClick={() => setSelectedId(layer.id)}
                  style={{
                    textAlign: 'left',
                    padding: '14px 16px',
                    borderRadius: 10,
                    border: active ? '2px solid #60a5fa' : '1px solid #24324d',
                    background: active ? '#172554' : '#121a2f',
                    color: '#f8fafc',
                    cursor: 'pointer',
                    transform: exploded ? `translateX(${idx * 4}px)` : 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <strong>{layer.name}</strong>
                  <div style={{ fontSize: 12, color: '#9fb0cc', marginTop: 4 }}>{layer.material}</div>
                </button>
              );
            })}
          </div>

          <aside
            style={{
              background: '#121a2f',
              border: '1px solid #24324d',
              borderRadius: 12,
              padding: 20,
              alignSelf: 'start',
            }}
          >
            <h2 style={{ marginTop: 0 }}>{selected.name}</h2>
            <p style={{ color: '#cbd5e1', lineHeight: 1.6 }}>{selected.note}</p>
            <ul style={{ paddingInlineStart: 18, color: '#9fb0cc', lineHeight: 1.9 }}>
              <li><strong>Material:</strong> {selected.material}</li>
              <li><strong>Thickness:</strong> {selected.thickness}</li>
              <li><strong>Thermal:</strong> {selected.thermal}</li>
            </ul>
          </aside>
        </section>
      </div>
    </main>
  );
}
