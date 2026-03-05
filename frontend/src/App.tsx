import React, { useState, useEffect, useCallback } from 'react';
import { Grid } from './Grid';
import * as api from './api';
import { RobotState, HistoryEntry } from './api';

export default function App() {
  const [robot, setRobot] = useState<RobotState>({ x: 0, y: 0, direction: 'NORTH', placed: false });
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [report, setReport] = useState('');

  const syncHistory = useCallback(async () => {
    const [state, hist] = await Promise.all([api.getState(), api.history(50)]);
    setRobot(state);
    setHistory(hist);
  }, []);

  useEffect(() => { syncHistory(); }, [syncHistory]);

  useEffect(() => {
    const onKey = async (e: KeyboardEvent) => {
      const map: Record<string, () => Promise<RobotState>> = {
        ArrowUp: api.move,
        ArrowLeft: api.left,
        ArrowRight: api.right,
      };
      if (!map[e.key]) return;
      e.preventDefault();
      setRobot(await map[e.key]());
      setHistory(await api.history(50));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const act = async (fn: () => Promise<RobotState>) => {
    setRobot(await fn());
    setHistory(await api.history(50));
  };

  const handlePlace = async (x: number, y: number) => {
    setRobot(await api.place(x, y, 'NORTH'));
    setHistory(await api.history(50));
  };

  // TODO: show something if the backend is down instead of silently failing
  const handleReport = async () => setReport(String(await api.report()));

  const handleReset = async () => {
    await api.reset();
    setRobot({ x: 0, y: 0, direction: 'NORTH', placed: false });
    setHistory([]);
    setReport('');
  };

  return (
    <div className="app">
      <h1>Toy Robot Simulator v2</h1>
      <p className="subtitle">Click a cell to place · arrow keys also work</p>

      <Grid robot={robot} onPlace={handlePlace} />

      <div className="controls">
        <button onClick={() => act(api.left)}>← Left</button>
        <button onClick={() => act(api.move)}>↑ Move</button>
        <button onClick={() => act(api.right)}>Right →</button>
        <button onClick={handleReport} className="report-btn">Report</button>
        <button onClick={handleReset} className="reset-btn">Reset</button>
      </div>

      {report && (
        <div className="report-box">{report}</div>
      )}

      <div className="history-section">
        <h2>Move history</h2>
        {history.length === 0 ? (
          <p className="empty">Nothing yet.</p>
        ) : (
          <ul className="history-list">
            {history.map((h) => (
              <li key={h.id}>
                <span className="h-id">#{h.id}</span>
                <span className="h-pos">({h.x},{h.y})</span>
                <span className="h-dir">{h.direction}</span>
                <span className="h-time">{new Date(h.createdAt).toLocaleTimeString()}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
