// require("dotenv").config();
// const mongoose = require("mongoose");
// const bcrypt = require("bcrypt");
// const User = require("./src/models/UserModel"); // đường dẫn đến model user của bạn

// // Thông tin admin muốn tạo
// const adminData = {
//   name: "Admin",
//   email: "admin@gmail.com",
//   password: "123456", // mật khẩu gốc, sẽ được hash
//   role: "admin"
// };

// async function createAdmin() {
//   try {
//     // Kết nối MongoDB
//     await mongoose.connect(process.env.MONGO_URI, {
//       useNewUrlParser: true,
//       useUnifiedTopology: true
//     });
//     console.log("✅ Đã kết nối MongoDB");

//     // Kiểm tra email đã tồn tại chưa
//     const existingUser = await User.findOne({ email: adminData.email });
//     if (existingUser) {
//       console.log("⚠️ Email đã tồn tại, không tạo mới.");
//       return;
//     }

//     // Hash mật khẩu
//     const hashedPassword = await bcrypt.hash(adminData.password, 10);

//     // Tạo user admin
//     const admin = new User({
//       name: adminData.name,
//       email: adminData.email,
//       password: hashedPassword,
//       role: adminData.role
//     });

//     await admin.save();
//     console.log("🎉 Tạo admin thành công:", admin.email);

//   } catch (err) {
//     console.error("❌ Lỗi:", err);
//   } finally {
//     mongoose.connection.close();
//   }
// }

// createAdmin();
