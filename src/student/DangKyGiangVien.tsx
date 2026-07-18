// src/student/DangKyGiangVien.tsx
import React, { useState } from 'react';

const DangKyGiangVien = () => {
  const [nguyenVong, setNguyenVong] = useState([
    { id: 1, ten: "Thầy Nguyễn Văn A", chiTieu: 5, daDangKy: false },
    { id: 2, ten: "Cô Nguyễn Thị A", chiTieu: 2, daDangKy: false },
    { id: 3, ten: "Thầy Nguyễn Văn B", chiTieu: 3, daDangKy: false },
  ]);

  const handleDangKy = (id: number) => {
    // Logic: Nếu chưa đăng ký thì chuyển thành true
    setNguyenVong(prev => prev.map(gv => 
      gv.id === id ? { ...gv, daDangKy: !gv.daDangKy } : gv
    ));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Đăng ký nguyện vọng giảng viên</h2>
      <p style={{ color: '#7f8c8d' }}>Bạn có thể chọn tối đa các giảng viên phù hợp với hướng nghiên cứu.</p>
      
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ background: '#f4f4f4' }}>
            <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Giảng viên</th>
            <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Chỉ tiêu còn lại</th>
            <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {nguyenVong.map((gv) => (
            <tr key={gv.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '12px' }}>{gv.ten}</td>
              <td style={{ padding: '12px' }}>{gv.chiTieu}</td>
              <td style={{ padding: '12px' }}>
                <button 
                  onClick={() => handleDangKy(gv.id)}
                  style={{ 
                    background: gv.daDangKy ? '#e74c3c' : '#27ae60',
                    color: 'white',
                    border: 'none',
                    padding: '8px 15px',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  {gv.daDangKy ? "Hủy đăng ký" : "Đăng ký"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DangKyGiangVien;