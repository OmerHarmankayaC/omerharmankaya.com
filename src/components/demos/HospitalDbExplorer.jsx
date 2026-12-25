import React, { useState } from 'react';
import { useLang } from '../../context/LangContext';

const DB_DATA = {
  patients: {
    count: 128,
    columns: [
      { name: 'id', type: 'INTEGER', key: 'PK' },
      { name: 'name', type: 'TEXT' },
      { name: 'birth_date', type: 'DATE' },
      { name: 'contact', type: 'TEXT' },
      { name: 'address', type: 'TEXT' },
      { name: 'medical_history', type: 'TEXT' },
      { name: 'insurance', type: 'TEXT' },
    ],
    samples: [
      [1, 'Ali Yılmaz', '1992-04-11', '0532…'],
      [2, 'Sarah Johnson', '1988-09-23', '0541…'],
    ],
    relationships: [
      { text: 'referenced by ', links: ['appointments', 'laboratory', 'prescriptions', 'billing'] },
    ],
  },
  doctors: {
    count: 24,
    columns: [
      { name: 'id', type: 'INTEGER', key: 'PK' },
      { name: 'name', type: 'TEXT' },
      { name: 'availability', type: 'TEXT' },
      { name: 'contact', type: 'TEXT' },
      { name: 'department_no', type: 'INTEGER', key: 'FK', target: 'departments' },
      { name: 'supervisor_id', type: 'INTEGER', key: 'FK', target: 'doctors' },
    ],
    samples: [
      [1, 'Dr. Elif Demir', 'Mon–Fri', '0533…'],
      [2, 'Dr. Mark Lee', 'Tue–Sat', '0544…'],
    ],
    relationships: [
      { text: 'department_no → ', links: ['departments'] },
      { text: 'supervisor_id → ', links: ['doctors'] },
      { text: 'attends ', links: ['appointments'] },
      { text: 'gives ', links: ['prescriptions'] },
      { text: 'asks ', links: ['laboratory'] },
    ],
  },
  appointments: {
    count: 341,
    columns: [
      { name: 'appointment_no', type: 'TEXT', key: 'PK' },
      { name: 'date', type: 'DATE' },
      { name: 'status', type: 'TEXT' },
      { name: 'patient_id', type: 'INTEGER', key: 'FK', target: 'patients' },
      { name: 'doctor_id', type: 'INTEGER', key: 'FK', target: 'doctors' },
    ],
    samples: [
      ['A-1042', '2026-07-15', 'Scheduled', 1],
      ['A-1043', '2026-07-16', 'Checked-in', 2],
    ],
    relationships: [
      { text: 'patient_id → ', links: ['patients'] },
      { text: 'doctor_id → ', links: ['doctors'] },
      { text: 'linked to ', links: ['billing'] },
    ],
  },
  prescriptions: {
    count: 512,
    columns: [
      { name: 'prescription_no', type: 'TEXT', key: 'PK' },
      { name: 'medicine', type: 'TEXT' },
      { name: 'patient_id', type: 'INTEGER', key: 'FK', target: 'patients' },
      { name: 'doctor_id', type: 'INTEGER', key: 'FK', target: 'doctors' },
    ],
    samples: [
      ['P-0091', 'Amoxicillin 500mg', 1, 1],
      ['P-0092', 'Ibuprofen 400mg', 2, 2],
    ],
    relationships: [
      { text: 'patient_id → ', links: ['patients'] },
      { text: 'doctor_id → ', links: ['doctors'] },
    ],
  },
  laboratory: {
    count: 206,
    columns: [
      { name: 'lab_no', type: 'TEXT', key: 'PK' },
      { name: 'test_type', type: 'TEXT' },
      { name: 'test_date', type: 'DATE' },
      { name: 'results', type: 'TEXT' },
      { name: 'patient_id', type: 'INTEGER', key: 'FK', target: 'patients' },
      { name: 'doctor_id', type: 'INTEGER', key: 'FK', target: 'doctors' },
    ],
    samples: [
      ['L-3310', 'Blood panel', '2026-07-12', 'Normal'],
      ['L-3311', 'X-ray', '2026-07-13', 'Pending'],
    ],
    relationships: [
      { text: 'patient_id → ', links: ['patients'] },
      { text: 'doctor_id → ', links: ['doctors'] },
    ],
  },
  billing: {
    count: 298,
    columns: [
      { name: 'billing_no', type: 'TEXT', key: 'PK' },
      { name: 'price', type: 'DECIMAL' },
      { name: 'status', type: 'TEXT' },
      { name: 'patient_id', type: 'INTEGER', key: 'FK', target: 'patients' },
      { name: 'appointment_no', type: 'TEXT', key: 'FK', target: 'appointments' },
    ],
    samples: [
      ['B-7781', '₺1.860', 'Paid', 1],
      ['B-7782', '₺930', 'Pending', 2],
    ],
    relationships: [
      { text: 'patient_id → ', links: ['patients'] },
      { text: 'appointment_no → ', links: ['appointments'] },
    ],
  },
  nurses: {
    count: 40,
    columns: [
      { name: 'id', type: 'INTEGER', key: 'PK' },
      { name: 'name', type: 'TEXT' },
      { name: 'contact', type: 'TEXT' },
      { name: 'assigned_doctor_id', type: 'INTEGER', key: 'FK', target: 'doctors' },
    ],
    samples: [
      [1, 'Ayşe Kaya', '0532…', 1],
      [2, 'John Carter', '0541…', 2],
    ],
    relationships: [{ text: 'assigned_doctor_id → ', links: ['doctors'] }],
  },
  departments: {
    count: 8,
    columns: [
      { name: 'department_no', type: 'INTEGER', key: 'PK' },
      { name: 'department_name', type: 'TEXT' },
      { name: 'head_doctor_id', type: 'INTEGER', key: 'FK', target: 'doctors' },
    ],
    samples: [
      [1, 'Cardiology', 2],
      [3, 'Pediatrics', 1],
    ],
    relationships: [{ text: 'head_doctor_id → ', links: ['doctors'] }],
  },
};

const TABLE_ORDER = [
  'patients',
  'doctors',
  'appointments',
  'prescriptions',
  'laboratory',
  'billing',
  'nurses',
  'departments',
];

export function HospitalDbExplorer() {
  const { lang } = useLang();
  const [selected, setSelected] = useState('patients');
  const current = DB_DATA[selected];
  const sampleCols = current.columns.slice(0, 4);

  return (
    <div className="artifact-box" style={{ padding: 0 }}>
      <div className="artifact-title" style={{ padding: '14px 18px', margin: 0, borderBottom: '1px solid var(--rule)' }}>
        <span>{lang === 'en' ? 'Relational Schema Explorer' : 'İlişkisel Şema Gezgini'}</span>
        <span>8 TABLES · SQL</span>
      </div>

      <div className="db-shell" style={{ border: 'none' }}>
        <div className="db-rail" role="tablist" aria-label={lang === 'en' ? 'Database tables' : 'Veritabanı tabloları'}>
          {TABLE_ORDER.map((table) => (
            <button
              key={table}
              type="button"
              role="tab"
              aria-selected={selected === table}
              className={`db-tab ${selected === table ? 'is-active' : ''}`}
              onClick={() => setSelected(table)}
            >
              <span>{table}</span>
              <span style={{ opacity: 0.6 }}>{DB_DATA[table].count}</span>
            </button>
          ))}
        </div>

        <div className="db-main" role="tabpanel" aria-live="polite">
          <div className="db-sql">
            <span className="db-sql-kw">SELECT</span> * <span className="db-sql-kw">FROM</span> {selected};
          </div>

          <div className="db-subhead">{lang === 'en' ? 'Columns' : 'Sütunlar'}</div>
          <div className="db-cols">
            {current.columns.map((col) => (
              <div key={col.name} className="db-col-row">
                <span className="db-col-name">{col.name}</span>
                <span className="db-col-type">{col.type}</span>
                {col.key === 'PK' && <span className="db-badge db-badge--pk">PK</span>}
                {col.key === 'FK' && (
                  <button
                    type="button"
                    className="db-badge db-badge--fk"
                    onClick={() => setSelected(col.target)}
                  >
                    FK → {col.target}
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="db-subhead">{lang === 'en' ? 'Sample Rows' : 'Örnek Kayıtlar'}</div>
          <div className="db-sample-wrap">
            <table className="db-sample-table">
              <thead>
                <tr>
                  {sampleCols.map((c) => (
                    <th key={c.name}>{c.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {current.samples.map((row, idx) => (
                  <tr key={idx}>
                    {row.map((val, cIdx) => (
                      <td key={cIdx}>{val}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="db-subhead">{lang === 'en' ? 'Relationships' : 'İlişkiler'}</div>
          <ul className="db-rel-list">
            {current.relationships.map((rel, idx) => (
              <li key={idx}>
                {rel.text}
                {rel.links.map((target, lIdx) => (
                  <React.Fragment key={target}>
                    <button type="button" className="db-rel-link" onClick={() => setSelected(target)}>
                      {target}
                    </button>
                    {lIdx < rel.links.length - 1 ? ', ' : ''}
                  </React.Fragment>
                ))}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
