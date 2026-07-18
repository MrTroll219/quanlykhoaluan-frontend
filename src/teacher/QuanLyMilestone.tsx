// src/teacher/QuanLyMilestone.tsx
import React, { useState } from 'react';

interface Milestone {
  id: number;
  ten: string;
  hanChot: string;
}

const QuanLyMilestone = () => {
  const [milestones, setMilestones] = useState<Milestone[]>([
    { id: 1, ten: "Nộp đề cương", hanChot: "2026-07-25" },
    { id: 2, ten: "Báo cáo tiến độ 1", hanChot: "2026-08-15" }
  ]);
  const [ten, setTen] = useState('');
  const [hanChot, setHanChot] = useState('');

  const themMilestone = () => {
    if (ten && hanChot) {
      setMilestones([...milestones, { id: Date.now(), ten, hanChot }]);
      setTen(''); setHanChot('');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Quản lý Cột mốc (Milestone)</h2>
      <div style={{ marginBottom: '20px' }}>
        <input placeholder="Tên cột mốc" value={ten} onChange={(e) => setTen(e.target.value)} style={{ marginRight: '10px' }} />
        <input type="date" value={hanChot} onChange={(e) => setHanChot(e.target.value)} style={{ marginRight: '10px' }} />
        <button onClick={themMilestone}>Thêm mới</button>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f4f4f4' }}>
            <th style={{ padding: '10px', textAlign: 'left' }}>Tên cột mốc</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Hạn chót</th>
          </tr>
        </thead>
        <tbody>
          {milestones.map((m) => (
            <tr key={m.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px' }}>{m.ten}</td>
              <td style={{ padding: '10px' }}>{m.hanChot}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default QuanLyMilestone;