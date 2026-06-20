const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));


app.use(express.urlencoded({extended: true}));

app.get('/', (req, res) => {
    res.render('index', {cuaca:null, error:null});
});

app.post('/cuaca', async (req, res) => {
    const kota = req.body.kota;

    const apiKey = '567de1a9d6f7bfa2fe3e0e4b095dcc3a'
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${kota}&appid=${apiKey}&units=metric&lang=id`;


    try{
        const response = await axios.get(url);
        const dataCuaca = response.data;

        let rekomendasiPakaian = "";
        const kondisi = dataCuaca.weather[0].main.toLowerCase();
        const suhu = dataCuaca.main.temp;


        if (kondisi.includes('rain') || kondisi.includes('drizzle')) {
            rekomendasiPakaian = "Hari ini hujan! jangan lupa bawa payung/jas hujan dan kenakan jaket hangat.";
        } else if (suhu > 30) {
            rekomendasiPakaian = "Cuaca cukup terik dan panas. Gunakan pakaian berbahan katun yang tipis dan santai.";
        } else if (suhu <= 22) {
            rekomendasiPakaian = "Udara sedang dingin/sejuk. Pakaian lengan panjang atau sweater akan sangat nyaman.";
        } else {
            rekomendasiPakaian = "Cuaca normal dan bersahabat. Kamu bebas memakai kaos atau pakaian kasual favoritmu";
        }

        const hasilFormating = {
            namaKota: dataCuaca.name,
            negara: dataCuaca.sys.country,
            suhu: Math.round(suhu),
            deskripsi: dataCuaca.weather[0].description,
            kelembapan: dataCuaca.main.humidity,
            pakaian: rekomendasiPakaian
        };

        res.render('index', {cuaca: hasilFormating, error: null});

    } catch (erorr) {
        if (error.response) {
            console.log("Detail error", error.response.status, error.response.data.message);
        }else{
            console.log("Detail Error", error.message);
        }
        res.render('index', {cuaca:null, error:'kota tidak ditemukan, silahkan coba lagi!'});
    }
});

app.listen(PORT, () => {
    console.log(`Server web cuaca berjalan di http://localhost:${PORT}`);
});