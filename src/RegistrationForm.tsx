// src/RegistrationForm.tsx
import React from "react";
import { useForm } from "react-hook-form";

interface FormData {
  name: string;
  email: string;
  password: string;
}

const RegistrationForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log("✅ Dữ liệu form hợp lệ:", data);
    alert(JSON.stringify(data, null, 2));
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh", // căn giữa theo chiều dọc
        backgroundColor: "#f2f4f8",
      }}
    >
      <div
        style={{
          width: "600px", // dài hơn
          padding: "40px",
          border: "1px solid #ccc",
          borderRadius: "15px",
          backgroundColor: "white",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "30px",
            color: "#007bff",
          }}
        >
          FORM ĐĂNG KÝ
        </h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Họ và Tên */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontWeight: "bold" }}>Họ & Tên:</label>
            <input
              type="text"
              {...register("name", {
                required: "Họ và tên là bắt buộc",
                minLength: { value: 2, message: "Phải có ít nhất 2 ký tự" },
                pattern: {
                  value: /^[\p{L}\s'-]+$/u,
                  message: "Tên chỉ được chứa chữ và khoảng trắng",
                },
              })}
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "5px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "16px",
              }}
              placeholder="Họ & tên của bạn"
            />
            {errors.name && (
              <p style={{ color: "red", marginTop: "5px" }}>
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontWeight: "bold" }}>Email:</label>
            <input
              type="email"
              {...register("email", {
                required: "Email là bắt buộc",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Định dạng email không hợp lệ",
                },
              })}
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "5px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "16px",
              }}
              placeholder="123@example.com"
            />
            {errors.email && (
              <p style={{ color: "red", marginTop: "5px" }}>
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Mật khẩu */}
          <div style={{ marginBottom: "25px" }}>
            <label style={{ fontWeight: "bold" }}>Mật khẩu:</label>
            <input
              type="password"
              {...register("password", {
                required: "Mật khẩu là bắt buộc",
                minLength: {
                  value: 6,
                  message: "Mật khẩu phải có ít nhất 6 ký tự",
                },
              })}
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "5px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "16px",
              }}
              placeholder="Ít nhất 6 ký tự"
            />
            {errors.password && (
              <p style={{ color: "red", marginTop: "5px" }}>
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Nút đăng ký */}
          <button
            type="submit"
            style={{
              backgroundColor: "#007bff",
              color: "white",
              padding: "12px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              width: "100%",
              fontSize: "16px",
              fontWeight: "bold",
              transition: "0.3s",
            }}
            onMouseOver={(e) =>
              ((e.target as HTMLButtonElement).style.backgroundColor = "#0056b3")
            }
            onMouseOut={(e) =>
              ((e.target as HTMLButtonElement).style.backgroundColor = "#007bff")
            }
          >
            Đăng ký
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationForm;
