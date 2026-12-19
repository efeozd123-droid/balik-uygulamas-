// Kullanıcının yazdığı ağırlığı sayıya çevirir ("2,5" ve "2.5" ikisi de olur)
// Geçersizse null döner
export const agirlikCevir = (metin : string) : number | null => {
    const sayi = parseFloat(metin.replace(",", ".").trim());
    if(!Number.isFinite(sayi) || sayi <= 0) return null;
    return sayi;
};

// 2.5 -> "2,5 kg"
export const agirlikYaz = (agirlik : number) : string => {
    const yuvarlanmis = Math.round(agirlik * 100) / 100;
    return `${String(yuvarlanmis).replace(".", ",")} kg`;
};

// Zaman damgasını "19.12.2026 14:05" şekline çevirir
export const tarihYaz = (zaman : number) : string => {
    const tarih = new Date(zaman);
    const iki = (sayi : number) => String(sayi).padStart(2, "0");
    return `${iki(tarih.getDate())}.${iki(tarih.getMonth() + 1)}.${tarih.getFullYear()} ` +
        `${iki(tarih.getHours())}:${iki(tarih.getMinutes())}`;
};
