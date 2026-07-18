import React, { useState } from 'react';

const LichHen = () => {
  const [lich, setLich] = useState([
    { id: 1, thoiGian: "2026-07-20 09:00", trangThai: "Trống" },
    { id: 2, thoiGian: "2026-07-20 14:00", trangThai: "Đã đặt" },
    { id: 3, thoiGian: "2026-07-21 09:00", trangThai: "Trống" },
  ]);

  const handleDatLich = (id: number) => {
    setLich(prev => prev.map(item => 
      item.id === id ? { ...item, trangThai: "Đã đặt" } : item
    ));
    alert("Đã đặt lịch hẹn thành công!");
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Lịch hẹn hướng dẫn</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {lich.map((item) => (
          <li key={item.id} style={{ 
            padding: '15px', 
            border: '1px solid #ddd', 
            marginBottom: '10px', 
            borderRadius: '5px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span><strong>{item.thoiGian}</strong> - Trạng thái: {item.trangThai}</span>
            {item.trangThai === "Trống" ? (
              <button onClick={() => handleDatLich(item.id)}>Đặt lịch</button>
            ) : (
              <button disabled>Đã kín</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};
export default LichHen;