// src/teacher/ChamDiem.tsx
import React, { useState } from 'react';

interface SinhVienDiem {
  id: number;
  tenSV: string;
  diemQuaTrinh: number;
  diemNoiDung: number;
  diemPhanBien: number;
}

const ChamDiem = () => {
  const [danhSach, setDanhSach] = useState<SinhVienDiem[]>([
    { id: 1, tenSV: "Nguyễn Văn A", diemQuaTrinh: 0, diemNoiDung: 0, diemPhanBien: 0 },
    { id: 2, tenSV: "Trần Thị B", diemQuaTrinh: 0, diemNoiDung: 0, diemPhanBien: 0 },
  ]);

  const capNhatDiem = (id: number, truong: keyof SinhVienDiem, giaTri: string) => {
    const diem = parseFloat(giaTri) || 0;
    setDanhSach(danhSach.map(item => 
      item.id === id ? { ...item, [truong]: diem } : item
    ));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Chấm điểm sinh viên</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ background: '#f4f4f4' }}>
            <th style={{ padding: '10px' }}>Sinh viên</th>
            <th style={{ padding: '10px' }}>Điểm Quá trình</th>
            <th style={{ padding: '10px' }}>Điểm Nội dung</th>
            <th style={{ padding: '10px' }}>Điểm Phản biện</th>
            <th style={{ padding: '10px' }}>Tổng kết</th>
          </tr>
        </thead>
        <tbody>
          {danhSach.map((sv) => (
            <tr key={sv.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px' }}>{sv.tenSV}</td>
              <td style={{ padding: '10px' }}>
                <input type="number" value={sv.diemQuaTrinh} onChange={(e) => capNhatDiem(sv.id, 'diemQuaTrinh', e.target.value)} style={{ width: '60px' }} />
              </td>
              <td style={{ padding: '10px' }}>
                <input type="number" value={sv.diemNoiDung} onChange={(e) => capNhatDiem(sv.id, 'diemNoiDung', e.target.value)} style={{ width: '60px' }} />
              </td>
              <td style={{ padding: '10px' }}>
                <input type="number" value={sv.diemPhanBien} onChange={(e) => capNhatDiem(sv.id, 'diemPhanBien', e.target.value)} style={{ width: '60px' }} />
              </td>
              <td style={{ padding: '10px' }}>
                {(sv.diemQuaTrinh + sv.diemNoiDung + sv.diemPhanBien) / 3}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ChamDiem;