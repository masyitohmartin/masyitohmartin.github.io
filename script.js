let dataIbu = JSON.parse(localStorage.getItem('ibu')) || [];
let dataImunisasi = JSON.parse(localStorage.getItem('imunisasi')) || [];

function showTab(id){
document.querySelectorAll('.tab').forEach(t=>t.classList.add('hidden'));
document.getElementById(id).classList.remove('hidden');
updateDashboard();
}

document.getElementById('tglLahirIbu').addEventListener('change',()=>{
let tgl=new Date(document.getElementById('tglLahirIbu').value);
let umur=new Date().getFullYear()-tgl.getFullYear();
document.getElementById('umurIbu').value=umur;
});

function simpanIbu(){
let nik=document.getElementById('nikIbu').value;
if(nik.length!==16||isNaN(nik)){alert('NIK harus 16 digit angka');return;}
let data={
nama:document.getElementById('namaIbu').value,
tgl:document.getElementById('tglMelahirkan').value,
bayi:document.getElementById('keadaanBayi').value
};
dataIbu.push(data);
localStorage.setItem('ibu',JSON.stringify(dataIbu));
renderIbu();
}

function renderIbu(){
let tbody=document.getElementById('tabelIbu');
tbody.innerHTML='';
dataIbu.forEach((d,i)=>{
tbody.innerHTML+=`<tr>
<td>${d.nama}</td>
<td>${d.tgl}</td>
<td>${d.bayi}</td>
<td><button onclick="hapusIbu(${i})">Hapus</button></td>
</tr>`;
});
updateDashboard();
}

function hapusIbu(i){
dataIbu.splice(i,1);
localStorage.setItem('ibu',JSON.stringify(dataIbu));
renderIbu();
}

function simpanImunisasi(){
let nik=document.getElementById('nikBayi').value;
let hp=document.getElementById('noHp').value;
if(nik.length!==16||isNaN(nik)){alert('NIK tidak valid');return;}
if(isNaN(hp)){alert('No HP harus angka');return;}
let data={
nama:document.getElementById('namaBayi').value,
tgl:document.getElementById('tglImunisasi').value,
kategori:document.getElementById('kategoriImunisasi').value
};
dataImunisasi.push(data);
localStorage.setItem('imunisasi',JSON.stringify(dataImunisasi));
renderImunisasi();
}

function renderImunisasi(){
let tbody=document.getElementById('tabelImunisasi');
tbody.innerHTML='';
dataImunisasi.forEach((d,i)=>{
tbody.innerHTML+=`<tr>
<td>${d.nama}</td>
<td>${d.tgl}</td>
<td>${d.kategori}</td>
<td><button onclick="hapusImunisasi(${i})">Hapus</button></td>
</tr>`;
});
updateDashboard();
}

function hapusImunisasi(i){
dataImunisasi.splice(i,1);
localStorage.setItem('imunisasi',JSON.stringify(dataImunisasi));
renderImunisasi();
}

function updateDashboard(){
document.getElementById('totalIbu').innerText=dataIbu.length;
document.getElementById('bayiHidup').innerText=dataIbu.filter(d=>d.bayi==='Hidup').length;
document.getElementById('bayiMeninggal').innerText=dataIbu.filter(d=>d.bayi==='Meninggal').length;
document.getElementById('imun24').innerText=dataImunisasi.filter(d=>d.kategori==='24 Jam').length;
document.getElementById('imun7').innerText=dataImunisasi.filter(d=>d.kategori==='< 7 Hari').length;

new Chart(document.getElementById('barChart'),{
type:'bar',
data:{labels:['Total Ibu','Bayi Hidup','Bayi Meninggal'],
datasets:[{data:[
dataIbu.length,
dataIbu.filter(d=>d.bayi==='Hidup').length,
dataIbu.filter(d=>d.bayi==='Meninggal').length
]}]}
});

new Chart(document.getElementById('pieChart'),{
type:'pie',
data:{labels:['24 Jam','< 7 Hari'],
datasets:[{data:[
dataImunisasi.filter(d=>d.kategori==='24 Jam').length,
dataImunisasi.filter(d=>d.kategori==='< 7 Hari').length
]}]}
});
}

renderIbu();
renderImunisasi();
updateDashboard();
