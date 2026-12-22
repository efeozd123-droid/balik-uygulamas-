import {IoniconsIconName} from "@react-native-vector-icons/ionicons";

// Open-Meteo: ücretsiz, API anahtarı istemeyen hava durumu servisi (https://open-meteo.com)
const KONUM_ADRESI = "https://geocoding-api.open-meteo.com/v1/search";
const TAHMIN_ADRESI = "https://api.open-meteo.com/v1/forecast";

const GUN_ADLARI = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];

export interface GunlukTahmin {
    tarih : string;
    gun : string;
    kod : number;
    enYuksek : number;
    enDusuk : number;
    ruzgar : number;
}

export interface HavaDurumu {
    sehir : string;
    sicaklik : number;
    nem : number;
    ruzgar : number;
    kod : number;
    gunler : GunlukTahmin[];
}

// Servisten gelen cevapların kullandığımız kısımları
interface KonumCevabi {
    results? : {name : string; latitude : number; longitude : number}[];
}
interface TahminCevabi {
    current : {
        temperature_2m : number;
        relative_humidity_2m : number;
        wind_speed_10m : number;
        weather_code : number;
    };
    daily : {
        time : string[];
        weather_code : number[];
        temperature_2m_max : number[];
        temperature_2m_min : number[];
        wind_speed_10m_max : number[];
    };
}

const veriCek = async <T>(adres : string, parametreler : Record<string, string>) : Promise<T> => {
    const cevap = await fetch(`${adres}?${new URLSearchParams(parametreler).toString()}`);
    if(!cevap.ok) throw new Error("Hava durumu servisine ulaşılamadı.");
    return cevap.json();
};

// Önce şehrin koordinatını bulur, sonra o noktanın hava durumunu getirir
export const havaDurumuGetir = async (sehir : string) : Promise<HavaDurumu> => {
    const konumlar = await veriCek<KonumCevabi>(KONUM_ADRESI, {name : sehir, count : "1", language : "tr"});
    const konum = konumlar.results?.[0];
    if(!konum) throw new Error(`"${sehir}" bulunamadı.`);

    const {current, daily} = await veriCek<TahminCevabi>(TAHMIN_ADRESI, {
        latitude : String(konum.latitude),
        longitude : String(konum.longitude),
        current : "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code",
        daily : "weather_code,temperature_2m_max,temperature_2m_min,wind_speed_10m_max",
        timezone : "auto",
        forecast_days : "3",
    });

    return {
        sehir : konum.name,
        sicaklik : Math.round(current.temperature_2m),
        nem : Math.round(current.relative_humidity_2m),
        ruzgar : Math.round(current.wind_speed_10m),
        kod : current.weather_code,
        gunler : daily.time.map((tarih, i) => ({
            tarih,
            gun : i === 0 ? "Bugün" : GUN_ADLARI[new Date(`${tarih}T12:00:00`).getDay()],
            kod : daily.weather_code[i],
            enYuksek : Math.round(daily.temperature_2m_max[i]),
            enDusuk : Math.round(daily.temperature_2m_min[i]),
            ruzgar : Math.round(daily.wind_speed_10m_max[i]),
        })),
    };
};

// Servisin kullandığı WMO hava kodunu yazıya ve ikona çevirir
export const havaAciklamasi = (kod : number) : {metin : string; ikon : IoniconsIconName} => {
    if(kod === 0) return {metin : "Açık", ikon : "sunny"};
    if(kod <= 2) return {metin : "Parçalı bulutlu", ikon : "partly-sunny"};
    if(kod === 3) return {metin : "Kapalı", ikon : "cloudy"};
    if(kod <= 48) return {metin : "Sisli", ikon : "cloud"};
    if(kod <= 67) return {metin : "Yağmurlu", ikon : "rainy"};
    if(kod <= 77) return {metin : "Karlı", ikon : "snow"};
    if(kod <= 82) return {metin : "Sağanak yağışlı", ikon : "rainy"};
    if(kod <= 86) return {metin : "Kar sağanaklı", ikon : "snow"};
    return {metin : "Fırtınalı", ikon : "thunderstorm"};
};

export type AvUygunlugu = {seviye : "success" | "warning" | "danger"; metin : string};

// Rüzgâr hızına (km/s) ve fırtınaya göre basit bir av notu verir
export const avUygunlugu = (ruzgar : number, kod : number) : AvUygunlugu => {
    if(kod >= 95 || ruzgar >= 40) return {seviye : "danger", metin : "Hava sert, denize çıkma."};
    if(ruzgar >= 20) return {seviye : "warning", metin : "Rüzgârlı, kıyıdan avlanmak daha güvenli."};
    return {seviye : "success", metin : "Hava sakin, av için uygun görünüyor."};
};
