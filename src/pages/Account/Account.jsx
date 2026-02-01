import React, { useState } from "react";
import "./Account.css";

const Account = () => {
  const [user, setUser] = useState({
    name: "Nguyễn Văn A",
    email: "nguyenvana@example.com",
    phone: "0987654321",
    address: "123 Đường ABC, TP.HCM",
    avatar: "https://via.placeholder.com/100"
  });
  const [isEditing, setIsEditing] = useState(false);
  const [newAvatar, setNewAvatar] = useState(null);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSave = () => {
    setIsEditing(false);
    alert("Thông tin đã được cập nhật!");
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setNewAvatar(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogout = () => {
    alert("Bạn đã đăng xuất!");
    // Thêm chức năng điều hướng đến trang đăng nhập
  };

  return (
    <div className="account-container">
      <h2 className="account-title">Thông tin tài khoản</h2>
      <div className="avatar-container">
        <img src={newAvatar || user.avatar} alt="Avatar" className="avatar" />
        <input type="file" accept="image/*" onChange={handleAvatarChange} />
      </div>
      <div className="info-section">
        {isEditing ? (
          <>
            <div className="info-item">
              <span>Họ và tên:</span>
              <input type="text" name="name" value={user.name} onChange={handleInputChange} />
            </div>
            <div className="info-item">
              <span>Email:</span>
              <input type="email" name="email" value={user.email} onChange={handleInputChange} />
            </div>
            <div className="info-item">
              <span>Số điện thoại:</span>
              <input type="text" name="phone" value={user.phone} onChange={handleInputChange} />
            </div>
            <div className="info-item">
              <span>Địa chỉ:</span>
              <input type="text" name="address" value={user.address} onChange={handleInputChange} />
            </div>
          </>
        ) : (
          <>
            <div className="info-item"><span>Họ và tên:</span><p>{user.name}</p></div>
            <div className="info-item"><span>Email:</span><p>{user.email}</p></div>
            <div className="info-item"><span>Số điện thoại:</span><p>{user.phone}</p></div>
            <div className="info-item"><span>Địa chỉ:</span><p>{user.address}</p></div>
          </>
        )}
      </div>
      <div className="button-group">
        {isEditing ? (
          <button className="btn-primary" onClick={handleSave}>Lưu</button>
        ) : (
          <button className="btn-primary" onClick={handleEditToggle}>Chỉnh sửa</button>
        )}
        <button className="btn-warning">Đổi mật khẩu</button>
        <button className="btn-danger" onClick={handleLogout}>Đăng xuất</button>
      </div>
    </div>
  );
};

export default Account;
