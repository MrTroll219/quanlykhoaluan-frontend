// src/teacher/ThietLapLich.tsx
import React, { useState } from 'react';

const ThietLapLich = () => {
  const [ngay, setNgay] = useState('');
  const [gio, setGio] = useState('');
  const [danhSachLich, setDanhSachLich] = useState<{ngay: string, gio: string}[]>([]);

  const luuLich = () => {
    if (ngay && gio) {
      setDanhSachLich([...danhSachLich, { ngay, gio }]);
      alert(`Đã thiết lập khung giờ: ${gio} ngày ${ngay}`);
      setNgay('');
      setGio('');
    } else {
      alert("Vui lòng chọn đầy đủ ngày và giờ!");
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Thiết lập khung giờ hướng dẫn</h2>
      <div style={{ marginBottom: '20px' }}>
        <input type="date" value={ngay} onChange={(e) => setNgay(e.target.value)} style={{ marginRight: '10px' }} />
        <input type="time" value={gio} onChange={(e) => setGio(e.target.value)} style={{ marginRight: '10px' }} />
        <button onClick={luuLich}>Thêm khung giờ</button>
      </div>

      <h4>Khung giờ đã thiết lập:</h4>
      <ul>
        {danhSachLich.map((item, index) => (
          <li key={index}>Ngày {item.ngay} lúc {item.gio}</li>
        ))}
      </ul>
    </div>
  );
};

export default ThietLapLich;