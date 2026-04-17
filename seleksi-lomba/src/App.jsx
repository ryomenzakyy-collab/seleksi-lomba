import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const calonPeserta = [
    {nama: 'Rusdi', nilaiUjian: 85},
    {nama: 'Amba', nilaiUjian: 60},
    {nama: 'Rian', nilaiUjian: 92},
    {nama: 'Fuad', nilaiUjian: 70},
    {nama: 'King Nasir', nilaiUjian: 88}
  ];

  const daftarPeserta = calonPeserta.map(peserta => peserta.nama);
  console.log(daftarPeserta);

  const pesertaLolos = calonPeserta.filter(
    peserta => peserta.nilaiUjian >= 80,
  );
  console.log(pesertaLolos);


  return (
    <>
    <div>
      <h1>Seleksi perserta lomba</h1>

      <h2>Peserta lomba</h2>
      <ul>
        {calonPeserta.map(peserta => (
          <li>{peserta.nama} - {peserta.nilaiUjian}</li>
        ))}
      </ul>

      <h2>Peserta yang lolos</h2>
      <ul>
        {pesertaLolos.map(peserta => (
          <li>{peserta.nama} - {peserta.nilaiUjian}</li>
        ))}
      </ul>
    </div>
    </>
  )
}

export default App
