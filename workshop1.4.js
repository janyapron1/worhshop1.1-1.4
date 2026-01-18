let username = "admin";
let password = "1234";
let age = 20;

if (username === "admin" && password === "1234" && age >= 18) {
  console.log("เข้าสู่ระบบสำเร็จ");
} else if (age < 18) {
  console.log("อายุไม่ถึงเกณฑ์");
} else {
  console.log("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
}

console.log("\n--- ทดสอบกรณีอื่น ---");

username = "user";
password = "1111";
age = 20;

if (username === "admin" && password === "1234" && age >= 18) {
  console.log("Test 2: เข้าสู่ระบบสำเร็จ");
} else if (age < 18) {
  console.log("Test 2: อายุไม่ถึงเกณฑ์");
} else {
  console.log("Test 2: ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
}

username = "admin";
password = "1234";
age = 15;

if (username === "admin" && password === "1234" && age >= 18) {
  console.log("Test 3: เข้าสู่ระบบสำเร็จ");
} else if (age < 18) {
  console.log("Test 3: อายุไม่ถึงเกณฑ์");
} else {
  console.log("Test 3: ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
}
