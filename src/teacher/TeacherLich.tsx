// src/teacher/TeacherLich.tsx
import React from 'react';

const TeacherLich = () => {
  const lich = [
    { ngay: "20/07/2026", gio: "08:00", viec: "Họp nhóm AI" },
    { ngay: "22/07/2026", gio: "14:00", viec: "Duyệt đề cương nhóm Web" }
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2>Lịch hướng dẫn</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
        <thead>
          <tr style={{ background: '#34495e', color: '#fff' }}>
            <th style={{ padding: '10px' }}>Ngày</th>
            <th style={{ padding: '10px' }}>Giờ</th>
            <th style={{ padding: '10px' }}>Công việc</th>
          </tr>
        </thead>
        <tbody>
          {lich.map((item, i) => (
            <tr key={i} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px', textAlign: 'center' }}>{item.ngay}</td>
              <td style={{ padding: '10px', textAlign: 'center' }}>{item.gio}</td>
              <td style={{ padding: '10px' }}>{item.viec}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TeacherLich;