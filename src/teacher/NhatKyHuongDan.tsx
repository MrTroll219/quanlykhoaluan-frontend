// src/teacher/NhatKyHuongDan.tsx
import React, { useState } from 'react';

interface NhatKy {
  id: number;
  ngay: string;
  noiDung: string;
}

const NhatKyHuongDan = () => {
  const [nhatKyList, setNhatKyList] = useState<NhatKy[]>([
    { id: 1, ngay: "2026-07-15", noiDung: "Thảo luận về cấu trúc cơ sở dữ liệu cho hệ thống." }
  ]);
  const [noiDung, setNoiDung] = useState('');

  const themNhatKy = () => {
    if (noiDung.trim() !== '') {
      const moi: NhatKy = {
        id: Date.now(),
        ngay: new Date().toISOString().split('T')[0],
        noiDung: noiDung
      };
      setNhatKyList([...nhatKyList, moi]);
      setNoiDung('');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Nhật ký hướng dẫn</h2>
      <textarea 
        placeholder="Nhập nội dung buổi hướng dẫn..."
        value={noiDung}
        onChange={(e) => setNoiDung(e.target.value)}
        style={{ width: '100%', height: '80px', marginBottom: '10px' }}
      />
      <button onClick={themNhatKy} style={{ marginBottom: '20px' }}>Lưu nhật ký</button>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f4f4f4', textAlign: 'left' }}>
            <th style={{ padding: '10px' }}>Ngày</th>
            <th style={{ padding: '10px' }}>Nội dung trao đổi</th>
          </tr>
        </thead>
        <tbody>
          {nhatKyList.map((item) => (
            <tr key={item.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px' }}>{item.ngay}</td>
              <td style={{ padding: '10px' }}>{item.noiDung}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default NhatKyHuongDan;