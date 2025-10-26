// src/components/namaAnalyzer.jsx
import React, { useState } from "react";

const NamaAnalyzer = () => {
    const [nama, setNama] = useState("");
    const [harga, setHarga] = useState(0);
    const [jumlahVokal, setJumlahVokal] = useState(0); // Menyimpan jumlah vokal (juga = diskon%)
    const [panjangNama, setPanjangNama] = useState(0);
    const [diskonNominal, setDiskonNominal] = useState(0);
    const [total, setTotal] = useState(0);

    // Fungsi format Rupiah
    const formatRupiah = (number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(number);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Hapus spasi berlebih
        const namaTanpaSpasi = nama.trim();
        const panjangNamaBaru = namaTanpaSpasi.length;

        // Hitung jumlah huruf vokal
        const vokalArray = namaTanpaSpasi.match(/[aiueoAIUEO]/g) || []; // membandingkan berapa banyak vokal yang ada
        const jumlahVokalBaru = vokalArray.length;

        // Diskon maksimal 10%
        const diskonPersen = Math.min(jumlahVokalBaru, 10); // untuk membandingkan dua angka dan mengambil yang lebih kecil
        const hargaAsNumber = Number(harga); // biar lebih aman aja 

        // Hitung nilai diskon dan total harga
        const nilaiDiskon = (hargaAsNumber * diskonPersen) / 100;
        const hargaSetelahDiskon = hargaAsNumber - nilaiDiskon;

        // Update state
        setPanjangNama(panjangNamaBaru);
        setJumlahVokal(diskonPersen);
        setDiskonNominal(nilaiDiskon);
        setTotal(hargaSetelahDiskon);
    };

    return (
        <div style={{ margin: "50px auto", textAlign: "center" }}>
            <h2>Program Diskon Berdasarkan Jumlah Huruf Vokal</h2>
            <form onSubmit={handleSubmit}>
                <label>
                    Total Belanja:
                    <input type="number" onChange={(e) => setHarga(e.target.valueAsNumber)} placeholder="Masukkan total belanja" style={{ marginLeft: "10px" }} />
                </label>
                <br />
                <label>
                    Nama Pelanggan:
                    <input type="text" onChange={(e) => setNama(e.target.value)} placeholder="Masukkan nama" style={{ marginLeft: "10px" }} />
                </label>
                <br />
                <button type="submit" style={{ marginTop: "10px" }}>
                    Hitung Diskon
                </button>
            </form>

            <div style={{ marginTop: "20px" }}>
                <p>Panjang Nama (tanpa spasi): {panjangNama}</p>
                <p>Diskon: {jumlahVokal}%</p>
                <p>Potongan Harga: {formatRupiah(diskonNominal)}</p>
                <p>Harga Setelah Diskon: {formatRupiah(total)}</p>
            </div>
        </div>
    );
};

export default NamaAnalyzer;
