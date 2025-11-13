function resetBg() {
  document.getElementById("statistik-area").style.backgroundColor = "";
  document.getElementById("progress-area").style.backgroundColor = "";
  document.getElementById("activity-area").style.backgroundColor = "";
  document.getElementById("lampiran-area").style.backgroundColor = "";
}

function home() {
  document.getElementById("nama").innerText = "Nama Mahasiswa";
  document.getElementById("kelas").innerText = "SI-3X";
  resetBg();
}

function mahasiswa() {
  document.getElementById("nama").innerText = "Sigit Budi Setiawan";
  resetBg();
}

function kelas() {
  document.getElementById("kelas").innerText = "SI-3N";
  resetBg();
}

function statistik() {
  resetBg();
  document.getElementById("statistik-area").style.backgroundColor = "#84b6e4ff";
}

function aktivitas() {
  resetBg();
  document.getElementById("progress-area").style.backgroundColor = "#84b6e4ff";
  document.getElementById("activity-area").style.backgroundColor = "#84b6e4ff";
}

function dokumen() {
  resetBg();
  document.getElementById("lampiran-area").style.backgroundColor = "#84b6e4ff";
}
