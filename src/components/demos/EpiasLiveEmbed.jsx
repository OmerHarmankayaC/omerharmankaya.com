import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useLang } from '../../context/LangContext';

export function EpiasLiveEmbed() {
  const { lang } = useLang();
  const [series, setSeries] = useState([]);
  const [loadingChart, setLoadingChart] = useState(true);
  const [chartError, setChartError] = useState(false);

  const [tableData, setTableData] = useState(null);
  const [loadingTable, setLoadingTable] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('https://loadcast.omerharmankaya.com/api/embed/series?days=8&granularity=hourly')
      .then((res) => res.json())
      .then((json) => {
        if (!active) return;
        const rows = (json?.data || []).map((d) => ({
          time: new Date(`${d.date}T${d.hour}:00`).getTime(),
          consumption: d.consumption,
          model_v1: d.model_v1,
        }));
        setSeries(rows);
        setLoadingChart(false);
      })
      .catch(() => {
        if (!active) return;
        setChartError(true);
        setLoadingChart(false);
      });

    fetch('https://loadcast.omerharmankaya.com/api/embed/accuracy-table')
      .then((res) => res.json())
      .then((json) => {
        if (!active) return;
        setTableData(json);
        setLoadingTable(false);
      })
      .catch(() => {
        if (!active) return;
        setLoadingTable(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const formatDateTick = (ts) =>
    new Date(ts).toLocaleDateString(lang === 'en' ? 'en-US' : 'tr-TR', {
      month: 'short',
      day: 'numeric',
    });

  const formatTooltipLabel = (ts) => {
    const d = new Date(ts);
    const dateStr = d.toLocaleDateString(lang === 'en' ? 'en-US' : 'tr-TR', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
    const timeStr = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return `${dateStr}, ${timeStr}`;
  };

  const segmentMap = {
    Genel: 'Overall',
    'Hafta içi': 'Weekday',
    'Hafta sonu': 'Weekend',
    'Tatil / bayram': 'Holiday',
  };
  const colMap = { 'Resmi+': 'Official+', Resmi: 'Official' };

  const translateSegment = (seg) => (lang === 'en' ? segmentMap[seg] || seg : seg);
  const translateCol = (col) => (lang === 'en' ? colMap[col] || col : col);

  return (
    <div className="artifact-box">
      <div className="artifact-title">
        <span>{lang === 'en' ? 'Figure 1 — Live Load Curve' : 'Şekil 1 — Canlı Yük Eğrisi'}</span>
        <span>loadcast.omerharmankaya.com</span>
      </div>

      {loadingChart ? (
        <div
          style={{
            height: 290,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            color: 'var(--muted)',
          }}
        >
          {lang === 'en' ? 'Fetching live series…' : 'Canlı veri çekiliyor…'}
        </div>
      ) : chartError || series.length === 0 ? (
        <div
          style={{
            height: 200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            color: 'var(--muted)',
          }}
        >
          {lang === 'en' ? 'Live feed temporarily unreachable.' : 'Canlı veri kaynağına şu an ulaşılamıyor.'}
        </div>
      ) : (
        <div style={{ width: '100%', height: 290 }}>
          <ResponsiveContainer>
            <LineChart data={series} margin={{ top: 8, right: 16, bottom: 4, left: 0 }}>
              <CartesianGrid stroke="var(--rule)" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="time"
                type="number"
                domain={['dataMin', 'dataMax']}
                tickCount={7}
                tickFormatter={formatDateTick}
                stroke="var(--muted)"
                fontSize={11}
                tickLine={false}
                axisLine={{ stroke: 'var(--rule)' }}
              />
              <YAxis
                stroke="var(--muted)"
                fontSize={11}
                domain={['auto', 'auto']}
                tickLine={false}
                axisLine={false}
                width={52}
              />
              <Tooltip
                labelFormatter={formatTooltipLabel}
                formatter={(value, name) => {
                  if (name === 'consumption') return [value, lang === 'en' ? 'Actual' : 'Gerçekleşen'];
                  return [value, name];
                }}
                contentStyle={{
                  backgroundColor: 'var(--paper)',
                  border: '1px solid var(--ink)',
                  borderRadius: 0,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                }}
              />
              <Line
                type="monotone"
                dataKey="consumption"
                name="consumption"
                stroke="#111110"
                strokeWidth={2}
                dot={false}
                connectNulls={false}
              />
              <Line
                type="monotone"
                dataKey="model_v1"
                name="Model v1.1"
                stroke="#E03B24"
                strokeWidth={1.75}
                dot={false}
                connectNulls={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {!loadingTable && tableData && (
        <div className="epias-table-wrap">
          <div className="artifact-title" style={{ marginTop: 12 }}>
            <span>{lang === 'en' ? 'Figure 2 — Error Comparison (MAPE)' : 'Şekil 2 — Hata Karşılaştırma Tablosu (MAPE)'}</span>
          </div>
          <table className="epias-table">
            <thead>
              <tr>
                <th>Segment</th>
                {tableData.columns.map((col) => (
                  <th key={col}>{translateCol(col)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableData.table.map((row) => (
                <tr key={row.segment}>
                  <td>{translateSegment(row.segment)}</td>
                  {row.cells.map((cell, i) => (
                    <td key={i} className={cell.is_best ? 'is-best' : ''}>
                      {cell.mape !== null ? cell.mape.toFixed(2) : '—'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="artifact-caption">
            {lang === 'en'
              ? `Backtest evaluated on historical data (last ${tableData.window_days} days).`
              : `Geriye dönük test — model geçmiş veriyle sınanmıştır (son ${tableData.window_days} gün).`}
          </p>
        </div>
      )}
    </div>
  );
}
