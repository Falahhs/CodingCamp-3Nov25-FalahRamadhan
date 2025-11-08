// Sambutan dinamis
const userName = prompt("Masukkan nama Anda:");
document.getElementById("welcome").textContent = `Hi ${userName}, Selamat Datang di Website`;

// Validasi dan tampilkan data form
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const dob = document.getElementById("dob").value;
  const gender = document.getElementById("gender").value;
  const message = document.getElementById("message").value.trim();
  const time = new Date().toLocaleString();

  if (!name || !dob || !gender || !message) {
    alert("Semua kolom harus diisi dengan benar!");
    return;
  }

  document.getElementById("output").innerHTML = `
    <h3>Data Terkirim:</h3>
    <p><strong>Waktu:</strong> ${time}</p>
    <p><strong>Nama:</strong> ${name}</p>
    <p><strong>Tanggal Lahir:</strong> ${dob}</p>
    <p><strong>Jenis Kelamin:</strong> ${gender}</p>
    <p><strong>Pesan:</strong> ${message}</p>
  `;

  document.getElementById("contactForm").reset();
});
