import React, { useState } from 'react';

const TienDo = () => {
  // Dữ liệu bao gồm cả nhận xét của giảng viên
  const [milestones] = useState([
    { id: 1, ten: "Nộp đề cương", hanChot: "2026-07-25", trangThai: "Đã hoàn thành", nhanXet: "Đạt yêu cầu" },
    { id: 2, ten: "Báo cáo tiến độ 1", hanChot: "2026-08-15", trangThai: "Đang chờ", nhanXet: "Chưa có nhận xét" },
    { id: 3, ten: "Báo cáo cuối kỳ", hanChot: "2026-09-30", trangThai: "Chưa tới hạn", nhanXet: "Chưa có nhận xét" },
  ]);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Tiến độ & Báo cáo</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ background: '#f4f4f4', textAlign: 'left' }}>
            <th style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>Tên cột mốc</th>
            <th style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>Hạn chót</th>
            <th style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>Trạng thái</th>
            <th style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>Nhận xét GV</th>
            <th style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {milestones.map((item) => (
            <tr key={item.id}>
              <td style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>{item.ten}</td>
              <td style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>{item.hanChot}</td>
              <td style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>
                <span style={{ color: item.trangThai === "Đã hoàn thành" ? "green" : item.trangThai === "Đang chờ" ? "orange" : "gray" }}>
                  {item.trangThai}
                </span>
              </td>
              <td style={{ padding: '12px', borderBottom: '1px solid #ddd', color: '#e67e22' }}>{item.nhanXet}</td>
              <td style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>
                <input type="file" style={{ width: '100px' }} />
                <button onClick={() => alert(`Đã nộp báo cáo cho: ${item.ten}`)}>Nộp</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TienDo;