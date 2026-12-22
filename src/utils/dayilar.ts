import {Av, metniSadelestir} from "@/utils/av";
import {enVerimliler} from "@/utils/istatistik";

export interface AvBilgisi {
    balik : string;
    yem : string;
    takim : string;
    zaman : string;
}

export interface Dayi {
    ad : string;
    bolge : string;
    yuz : string;
    soz : string;
    avYasak : boolean;
    bilgi : AvBilgisi;
    uyari : string;
}

const IC_KORFEZ_UYARISI = "İnciraltı Kent Ormanı ile Bostanlı arasındaki hattın doğusunda amatör av yasak (6/2 sayılı tebliğ). Uzmanlar buradan tutulan balığın yenmemesini öneriyor.";
const GENEL_UYARI = "Boy sınırları ve yasaklar değişebilir. Ava çıkmadan güncel tebliğe bak.";

// İzmir Körfezi'nin bölgelerini anlatan dayılar (hayali karakterler).
// Bölge bilgilerinin kaynakları README dosyasında yazar.
export const DAYILAR : Dayi[] = [
    {
        ad : "Kemal Dayı",
        bolge : "Karantina",
        yuz : "👴",
        soz : "Burada kıyıdan olta atanı çok gördüm evlat, ama iç körfez yasak bölge. Kim ne tutar anlatırım, sen oltayı Güzelbahçe'ye sakla.",
        bilgi : {
            balik : "Çipura, levrek, mırmır, granyöz",
            yem : "Boru kurdu, mamun, madya",
            takim : "Tek iğneli, gezer kurşunlu dip takımı",
            zaman : "Çipura ve levrek için temmuz-ağustos",
        },
        avYasak : true,
        uyari : IC_KORFEZ_UYARISI,
    },
    {
        ad : "Hasan Dayı",
        bolge : "Bostanlı",
        yuz : "🧔",
        soz : "Burada çipura da var kefal de, ama yasak hattı buradan başlıyor. Cezası da var, balığı da yenmez.",
        bilgi : {
            balik : "Çipura (lidaki), kefal, levrek, isparoz",
            yem : "Boru kurdu, mamun, karides",
            takim : "2-3 numara tek iğneli, gezer kurşunlu dip takımı",
            zaman : "Kefal ve levrek yıl boyu",
        },
        avYasak : true,
        uyari : IC_KORFEZ_UYARISI,
    },
    {
        ad : "Rıza Kaptan",
        bolge : "Güzelbahçe",
        yuz : "👨‍✈️",
        soz : "Yemliyi uzağa at, sabırla bekle. Mırmırla kaba lidaki uzakta gezer.",
        bilgi : {
            balik : "Çipura (lidaki), mırmır, isparoz, levrek, kalamar",
            yem : "Boru kurdu, sülünez, mamun, sardalye",
            takim : "Tek iğneli, gezer kurşunlu dip takımı. Kalamar için kalamar zokası",
            zaman : "En verimli dönem eylül-kasım",
        },
        avYasak : false,
        uyari : GENEL_UYARI,
    },
    {
        ad : "Osman Dayı",
        bolge : "Urla",
        yuz : "👨‍🌾",
        soz : "Çeşmealtı bereketlidir evlat. Gündüz çipurayı kolla, gece mırmırı bekle.",
        bilgi : {
            balik : "Çipura, karagöz, mercan, istavrit, mırmır",
            yem : "Taze sardalye veya hamsi",
            takim : "Kurşunlu dip takımı",
            zaman : "Mırmır için gece",
        },
        avYasak : false,
        uyari : GENEL_UYARI,
    },
    {
        ad : "Yusuf Dayı",
        bolge : "Mordoğan",
        yuz : "👨‍🦳",
        soz : "Levreğe dip oltası, kefale ekmek içi. Takımı balığa göre kur, balığı takıma uydurma.",
        bilgi : {
            balik : "Levrek, çipura, kefal, karagöz, istavrit, kalamar",
            yem : "Levrek ve çipuraya sülünez, boru kurdu. Kefale ekmek içi",
            takim : "Dip oltası. Kefal için yüzer takım",
            zaman : "Lüfer için sonbahar",
        },
        avYasak : false,
        uyari : "Ayıbalığı mevkii fok alanıdır, orada kıyıdan olta atmak yasak.",
    },
    {
        ad : "Cemal Reis",
        bolge : "Foça",
        yuz : "👨‍🦱",
        soz : "Foça fokun evidir, biz misafiriz. Misinanı, naylonunu denizde bırakma.",
        bilgi : {
            balik : "Çipura, karagöz, mırmır, kefal, levrek",
            yem : "Boru kurdu, sülünez, mamun",
            takim : "Yemli dip takımı",
            zaman : "Lidaki ve mırmır için nisan ortasından sonra",
        },
        avYasak : false,
        uyari : "Foça özel çevre koruma bölgesidir. Gitmeden ilçedeki yasak yerleri sor.",
    },
];

// Balık türlerine özel tavsiyeler (anahtarlar metniSadelestir ile sadeleştirilmiş hâlde yazılır)
const TUR_TAVSIYELERI : Record<string, string> = {
    levrek : "Levrek gün doğarken ve batarken kıyıya sokulur. Hafif çalkantılı suda şansın artar.",
    lufer : "Lüferin dişi keskindir, misinayı keser. İğnenin önüne çelik tel koymayı unutma.",
    cipura : "Çipura dipte beslenir. Dip takımı kur, midye veya karides dene, vuruşta acele etme.",
    istavrit : "İstavrit sürüyle gezer. Birini bulduysan yerini değiştirme, çapariyi aynı derinliğe indir.",
    palamut : "Palamut hızlı balıktır. Kaşığı hızlı sar, suyun üstünde kuş görürsen oraya bak.",
    kefal : "Kefal ürkektir. Sessiz ol, ince misina ve ekmek içi kullan.",
    mezgit : "Mezgit dibe yakın durur. Yemini dibin hemen üstünde tut.",
};

// En çok tutulan türden başlayarak, tavsiyesi olan ilk türü bulur
export const turTavsiyesi = (avlar : Av[]) : {tur : string; metin : string} | null => {
    for (const {ad} of enVerimliler(avlar, "balikTuru")){
        const metin = TUR_TAVSIYELERI[metniSadelestir(ad)];
        if(metin) return {tur : ad, metin};
    }
    return null;
};
