// src/includes/StudentLayout.tsx
import { Outlet, useLocation, Link } from 'react-router-dom';

const StudentLayout = () => {
  const location = useLocation();

  // Danh sách menu đầy đủ
  const menuItems = [
    { name: "Dashboard SV", path: "/student" },
    { name: "Đăng ký giảng viên", path: "/student/dang-ky-gv" },
    { name: "Nộp đề cương", path: "/student/de-cuong" },
    { name: "Tiến độ & Báo cáo", path: "/student/tien-do" },
    { name: "Lịch hẹn hướng dẫn", path: "/student/lich-hen" },
    { name: "Bảo vệ khóa luận", path: "/student/bao-ve" }, // Đã thêm
  ];

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'Arial, sans-serif' }}>
      {/* Sidebar */}
      <nav style={{ width: '250px', background: '#2c3e50', color: '#fff', padding: '20px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Sinh Viên</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path} style={{ marginBottom: '10px' }}>
                <Link 
                  to={item.path} 
                  style={{ 
                    color: isActive ? '#3498db' : '#fff', 
                    textDecoration: 'none', 
                    fontWeight: isActive ? 'bold' : 'normal',
                    display: 'block',
                    padding: '10px',
                    borderRadius: '5px',
                    background: isActive ? '#34495e' : 'transparent'
                  }}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Main Content */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#f4f7f6', overflowY: 'auto' }}>
        {/* UC-13: Thanh thông báo */}
        <div style={{ background: '#f1c40f', padding: '12px', textAlign: 'center', fontWeight: 'bold', borderBottom: '2px solid #d4ac0d' }}>
          🔔 Thông báo: Hạn chót nộp báo cáo tiến độ 1 là ngày 15/08/2026!
        </div>
        
        <div style={{ padding: '20px' }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};
export default StudentLayout;