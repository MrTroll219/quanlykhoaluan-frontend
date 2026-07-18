import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './login';
import AdminDashboard from './admin/AdminDashboard';
import Layout from './includes/layout';
import KhoaLuan from './admin/KhoaLuan';
import QuanLyTaiKhoan from './admin/QuanLyTaiKhoan';
import QuanLyHocKy from './admin/QuanLyHocKy';
import PhanCongGiangVien from './admin/PhanCongGiangVien';

import TeacherLayout from './includes/TeacherLayout'; 
import TeacherDashboard from './teacher/TeacherDashboard';
import TeacherKhoaLuan from './teacher/TeacherKhoaLuan';
import ChamDiem from './teacher/ChamDiem';
import TeacherLich from './teacher/TeacherLich';
import TeacherSV from './teacher/TeacherSV';
import DuyetDeCuong from './teacher/DuyetDeCuong';
import NhatKyHuongDan from './teacher/NhatKyHuongDan';
import ThietLapLich from './teacher/ThietLapLich';
import QuanLyMilestone from './teacher/QuanLyMilestone';

import StudentLayout from './includes/StudentLayout';
import DangKyGiangVien from './student/DangKyGiangVien';
import NopDeCuong from './student/NopDeCuong';
import TienDo from './student/TienDo';
import LichHen from './student/LichHen';
import BaoVeKhoaLuan from './student/BaoVeKhoaLuan';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Trang đăng nhập */}
        <Route path="/" element={<Login />} />
        
        {/* Nhóm quyền Admin */}
        <Route element={<Layout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/khoa-luan" element={<KhoaLuan />} />
          <Route path="/admin/tai-khoan" element={<QuanLyTaiKhoan />} />
          <Route path="/admin/hoc-ky" element={<QuanLyHocKy />} />
          <Route path="/admin/phan-cong" element={<PhanCongGiangVien />} />
        </Route>

        {/* Nhóm quyền Giảng viên */}
        <Route element={<TeacherLayout />}>
          <Route path="/teacher" element={<TeacherDashboard />} />
          <Route path="/teacher/khoa-luan" element={<TeacherKhoaLuan />} />
          <Route path="/teacher/cham-diem" element={<ChamDiem />} />
          <Route path="/teacher/lich" element={<TeacherLich />} />
          <Route path="/teacher/sinh-vien" element={<TeacherSV />} />
          <Route path="/teacher/duyet-de-cuong" element={<DuyetDeCuong />} />
          <Route path="/teacher/nhat-ky" element={<NhatKyHuongDan />} />
          <Route path="/teacher/thiet-lap-lich" element={<ThietLapLich />} />
          <Route path="/teacher/milestone" element={<QuanLyMilestone />} />
        </Route>
      <Route element={<StudentLayout />}>
          <Route path="/student" element={<div>Dashboard Sinh viên</div>} />
          <Route path="/student/dang-ky-gv" element={<DangKyGiangVien />} />
          <Route path="/student/de-cuong" element={<NopDeCuong />} />
          <Route path="/student/tien-do" element={<TienDo />} />
          <Route path="/student/lich-hen" element={<LichHen />} />
          <Route path="/student/bao-ve" element={<BaoVeKhoaLuan />} />
        </Route>
        
      
      
      
      </Routes>
    </BrowserRouter>
  );
}

export default App;