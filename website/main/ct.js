    var modal = document.getElementById("contactModal");
    var btn = document.querySelector(".contact-btn"); // ปุ่ม "ติดต่อ" ใน Navbar
    var span = document.querySelector(".close-btn"); // ปุ่มปิด (X)

    // 2. เมื่อผู้ใช้คลิกปุ่ม "ติดต่อ" ให้แสดง Modal
    btn.onclick = function(e) {
      e.preventDefault(); // ป้องกันไม่ให้ลิงก์ #contact ทำงาน
      modal.style.display = "block";
    }

    // 3. เมื่อผู้ใช้คลิกปุ่มปิด (X) ให้ซ่อน Modal
    span.onclick = function() {
      modal.style.display = "none";
    }

    // 4. เมื่อผู้ใช้คลิกนอก Modal ให้ซ่อน Modal
    window.onclick = function(event) {
      if (event.target == modal) {
        modal.style.display = "none";
      }
}