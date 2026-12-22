import {FunctionReturnType} from "convex/server";
import {api} from "../../convex/_generated/api";

// Listede gösterilen av kaydı (tarih ve fotoğraf adresiyle birlikte)
export type Av = FunctionReturnType<typeof api.avlar.getAvlar>[number];

// Kullanıcının yazdığı sayıyı çevirir ("2,5" ve "2.5" ikisi de olur)
// Geçersizse veya 0'dan büyük değilse null döner
export const sayiCevir = (metin : string) : number | null => {
    const sayi = Number(metin.replace(",", ".").trim());
    if(!Number.isFinite(sayi) || sayi <= 0) return null;
    return sayi;
};

// 2.5 -> "2,5"
export const sayiYaz = (sayi : number) : string =>
    String(Math.round(sayi * 100) / 100).replace(".", ",");

export const agirlikYaz = (agirlik : number) : string => `${sayiYaz(agirlik)} kg`;

export const boyYaz = (boy : number) : string => `${sayiYaz(boy)} cm`;

// Zaman damgasını "19.12.2026" şekline çevirir
export const tarihYaz = (zaman : number) : string => {
    const tarih = new Date(zaman);
    const iki = (sayi : number) => String(sayi).padStart(2, "0");
    return `${iki(tarih.getDate())}.${iki(tarih.getMonth() + 1)}.${tarih.getFullYear()}`;
};

// Kayıtlar parça parça silindiği için hiç kayıt kalmayana kadar tekrarlar, toplam sayıyı döner
export const hepsiniSil = async (parcaSil : () => Promise<{deleteCount : number}>) : Promise<number> => {
    let toplam = 0;
    while (true){
        const {deleteCount} = await parcaSil();
        if(deleteCount === 0) return toplam;
        toplam += deleteCount;
    }
};

// Aynı kelimenin farklı yazımlarını eşitler: "LÜFER", "Lüfer" ve "lufer" -> "lufer"
export const metniSadelestir = (metin : string) : string =>
    metin
        .trim()
        .replace(/[İIı]/g, "i")
        .toLowerCase()
        .replace(/ş/g, "s")
        .replace(/ç/g, "c")
        .replace(/ğ/g, "g")
        .replace(/ü/g, "u")
        .replace(/ö/g, "o");
