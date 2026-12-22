import {Av, metniSadelestir} from "@/utils/av";

const AY_ADLARI = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];

// Bir türün, yerin veya yemin toplam değerleri
export interface Grup {
    ad : string;
    adet : number;
    toplamAgirlik : number;
    enAgir : number;
}

export type GrupAlani = "balikTuru" | "yer" | "yem";

export interface AylikAv {
    anahtar : string;
    ay : string;
    adet : number;
}

// Toplam av, toplam ağırlık, geri bırakılan sayısı ve en ağır balık
export const ozetHesapla = (avlar : Av[]) => ({
    toplamAv : avlar.length,
    toplamAgirlik : avlar.reduce((toplam, av) => toplam + av.agirlik, 0),
    serbestSayisi : avlar.filter((av) => av.serbestBirakildi).length,
    enAgir : avlar.length > 0
        ? avlar.reduce((enBuyuk, av) => (av.agirlik > enBuyuk.agirlik ? av : enBuyuk))
        : null,
});

// Avları verilen alana göre gruplar ("Levrek" ve "levrek" aynı grup sayılır)
export const grupla = (avlar : Av[], alan : GrupAlani) : Grup[] => {
    const gruplar = new Map<string, Grup>();
    for (const av of avlar){
        const ad = av[alan];
        if(!ad) continue;
        const anahtar = metniSadelestir(ad);
        const grup = gruplar.get(anahtar) ?? {ad, adet : 0, toplamAgirlik : 0, enAgir : 0};
        grup.adet += 1;
        grup.toplamAgirlik += av.agirlik;
        grup.enAgir = Math.max(grup.enAgir, av.agirlik);
        gruplar.set(anahtar, grup);
    }
    return [...gruplar.values()];
};

// Her türün rekoru, en ağırdan başlayarak
export const turRekorlari = (avlar : Av[]) : Grup[] =>
    grupla(avlar, "balikTuru").sort((a, b) => b.enAgir - a.enAgir);

// En çok tutulan türler, en çok av yapılan yerler veya en çok tutan yemler (eşitlikte ağır olan önde)
export const enVerimliler = (avlar : Av[], alan : GrupAlani) : Grup[] =>
    grupla(avlar, alan).sort((a, b) => b.adet - a.adet || b.toplamAgirlik - a.toplamAgirlik);

// Son 6 ayın av sayıları (av olmayan aylar 0 görünür)
export const aylikAvlar = (avlar : Av[], bugun : Date = new Date(), aySayisi = 6) : AylikAv[] => {
    const aylar : AylikAv[] = [];
    for (let geri = aySayisi - 1; geri >= 0; geri--){
        const ay = new Date(bugun.getFullYear(), bugun.getMonth() - geri, 1);
        const adet = avlar.filter((av) => {
            const tarih = new Date(av.tarih);
            return tarih.getFullYear() === ay.getFullYear() && tarih.getMonth() === ay.getMonth();
        }).length;
        aylar.push({
            anahtar : `${ay.getFullYear()}-${ay.getMonth()}`,
            ay : AY_ADLARI[ay.getMonth()],
            adet,
        });
    }
    return aylar;
};
