document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value.trim();

  if (name.length <= 20) {
    alert("Họ và tên phải dài hơn 20 ký tự!");
    return;
  }
  if (email.length <= 20) {
    alert("Email phải dài hơn 20 ký tự!");
    return;
  }
  if (message.length <= 50) {
    alert("Nội dung phải dài hơn 50 ký tự!");
    return;
  }
  console.log("Họ và Tên:", name);
  console.log("Email:", email);
  console.log("Chủ đề:", subject);
  console.log("Nội dung:", message);

  alert("Gửi form thành công!");
});
