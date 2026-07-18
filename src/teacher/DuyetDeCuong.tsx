// src/teacher/DuyetDeCuong.tsx
import React, { useState } from 'react';

interface DeCuong {
  id: number;
  sinhVien: string;
  tenDeTai: string;
  trangThai: 'Chờ duyệt' | 'Đã duyệt' | 'Yêu cầu chỉnh sửa';
  nhanXet?: string;
}

const DuyetDeCuong = () => {
  const [danhSach, setDanhSach] = useState<DeCuong[]>([
    { id: 1, sinhVien: "Nguyễn Văn A", tenDeTai: "Nghiên cứu ứng dụng Web", trangThai: "Chờ duyệt" },
    { id: 2, sinhVien: "Trần Thị B", tenDeTai: "Phát triển hệ thống IoT", trangThai: "Chờ duyệt" },
  ]);

  const [nhanXet, setNhanXet] = useState('');

  const xuLyDuyet = (id: number) => {
    setDanhSach(danhSach.map(item => 
      item.id === id ? { ...item, trangThai: 'Đã duyệt', nhanXet: '' } : item
    ));
  };

  const xuLySua = (id: number) => {
    setDanhSach(danhSach.map(item => 
      item.id === id ? { ...item, trangThai: 'Yêu cầu chỉnh sửa', nhanXet: nhanXet } : item
    ));
    setNhanXet('');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Duyệt đề cương khóa luận</h2>
      
      <textarea 
        placeholder="Nhập nhận xét nếu yêu cầu sinh viên chỉnh sửa..."
        value={nhanXet}
        onChange={(e) => setNhanXet(e.target.value)}
        style={{ width: '100%', marginBottom: '10px', height: '60px' }}
      />

      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
        <thead>
          <tr style={{ background: '#f4f4f4', textAlign: 'left' }}>
            <th style={{ padding: '10px' }}>Sinh viên</th>
            <th style={{ padding: '10px' }}>Tên đề tài</th>
            <th style={{ padding: '10px' }}>Trạng thái</th>
            <th style={{ padding: '10px' }}>Nhận xét</th>
            <th style={{ padding: '10px' }}>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {danhSach.map((item) => (
            <tr key={item.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px' }}>{item.sinhVien}</td>
              <td style={{ padding: '10px' }}>{item.tenDeTai}</td>
              <td style={{ padding: '10px' }}>{item.trangThai}</td>
              <td style={{ padding: '10px', color: 'red' }}>{item.nhanXet}</td>
              <td style={{ padding: '10px' }}>
                <button onClick={() => xuLyDuyet(item.id)}>Duyệt</button>
                <button onClick={() => xuLySua(item.id)} style={{ marginLeft: '5px' }}>Yêu cầu sửa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DuyetDeCuong;