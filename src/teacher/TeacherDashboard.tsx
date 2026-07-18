// src/teacher/TeacherDashboard.tsx
import React from 'react';

const TeacherDashboard = () => {
  // Dữ liệu giả lập cho các thẻ thống kê
  const stats = [
    { title: "Sinh viên hướng dẫn", count: 5, color: "#3498db" },
    { title: "Đề cương chờ duyệt", count: 2, color: "#e67e22" },
    { title: "Lịch hướng dẫn tuần này", count: 3, color: "#27ae60" },
    { title: "Chưa chấm điểm", count: 1, color: "#e74c3c" },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2>Dashboard Giảng Viên</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginTop: '20px' }}>
        {stats.map((item, index) => (
          <div key={index} style={{ 
            padding: '20px', 
            background: item.color, 
            color: '#fff', 
            borderRadius: '10px',
            textAlign: 'center'
          }}>
            <h3 style={{ margin: 0, fontSize: '24px' }}>{item.count}</h3>
            <p style={{ margin: '10px 0 0 0' }}>{item.title}</p>
          </div>
        ))}
      </div>
      
      <div style={{ marginTop: '30px', padding: '20px', background: '#fff', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
        <h3>Thông báo quan trọng</h3>
        <p>• <b>Nhắc nhở:</b> Hạn chót duyệt đề cương khóa luận là ngày 25/07/2026.</p>
        <p>• <b>Lưu ý:</b> Vui lòng nhập điểm quá trình cho các nhóm đã hoàn thành bản thảo 1.</p>
      </div>
    </div>
  );
};

export default TeacherDashboard;