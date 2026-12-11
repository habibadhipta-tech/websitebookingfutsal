const SUPABASE_URL = "https://nxcgesdhxmarvcbypcxc.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_MBwUr1TV3zqiCBR7gT9AaQ_8rkmq_j-";
const hargaPerJam = 100000;

let bookingList = JSON.parse(localStorage.getItem("booking")) || [];

tampilData();

function booking(){

    let nama = document.getElementById("nama").value;
    let tanggal = document.getElementById("tanggal").value;
    let jam = document.getElementById("jam").value;
    let lapangan = document.getElementById("lapangan").value;
    let durasi = document.getElementById("durasi").value;

    if(nama=="" || tanggal=="" || jam==""){
        alert("Lengkapi data terlebih dahulu!");
        return;
    }

    let total = hargaPerJam * durasi;

    bookingList.push({
        nama,
        tanggal,
        jam,
        lapangan,
        durasi,
        total
    });

    localStorage.setItem("booking", JSON.stringify(bookingList));

    tampilData();

    document.getElementById("nama").value="";
    document.getElementById("tanggal").value="";
    document.getElementById("jam").value="";
    document.getElementById("durasi").value=1;

}

function tampilData(){

    let tbody = document.getElementById("dataBooking");

    tbody.innerHTML="";

    bookingList.forEach((item)=>{

        tbody.innerHTML += `
        <tr>
            <td>${item.nama}</td>
            <td>${item.tanggal}</td>
            <td>${item.jam}</td>
            <td>${item.lapangan}</td>
            <td>${item.durasi} Jam</td>
            <td>Rp ${item.total.toLocaleString('id-ID')}</td>
        </tr>
        `;

    });

}
