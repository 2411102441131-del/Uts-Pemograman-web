const form = document.getElementById('formMahasiswa');
const tabel = document.getElementById('tabelMahasiswa').getElementsByTagName('tbody')[0];

let dataMahasiswa = [
  { nama: "Budi Santoso", prodi: "TI", semester: 3 },
  { nama: "Siti Nurhaliza", prodi: "SI", semester: 4 }
];

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nama = document.getElementById('nama').value;
  const nim = document.getElementById('nim').value;
  const semester = document.getElementById('semester').value;
  const prodi = document.getElementById('prodi').value;
  const email = document.getElementById('email').value;

  dataMahasiswa.push({ nama, prodi, semester, nim, email });

  console.log(" Data Mahasiswa:", dataMahasiswa);
  console.log("🗸 Data baru ditambahkan:", { nama, nim, prodi, semester, email });

  renderTable();
  form.reset();

  // Pesan sukses
  const pesan = document.createElement('div');
  pesan.textContent = "🗸 Data berhasil ditambahkan!";
  pesan.classList.add('alert', 'alert-success', 'mt-3');
  form.appendChild(pesan);

  setTimeout(() => pesan.remove(), 2000);
});

function renderTable() {
  tabel.innerHTML = "";
  dataMahasiswa.forEach((mhs, index) => {
    const row = tabel.insertRow();
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${mhs.nama}</td>
      <td>Prodi: ${mhs.prodi}<br>Semester: ${mhs.semester}</td>
    `;
  });
}

renderTable();
