import {useState} from "react";
import {useMutation} from "convex/react";
import {api} from "../../convex/_generated/api";
import {Id} from "../../convex/_generated/dataModel";
import {Av, sayiCevir, sayiYaz} from "@/utils/av";
import {FotografKaynagi, fotografSec, fotografYukle} from "@/utils/foto";
import {uyar} from "@/utils/uyari";

interface FormDegerleri {
    balikTuru : string;
    agirlik : string;
    boy : string;
    yer : string;
    yem : string;
    notlar : string;
    tarih : number;
    // id varsa fotoğraf zaten depoda, yoksa henüz yüklenmemiş
    fotograf : {uri : string; id? : Id<"_storage">} | null;
}

const baslangicDegerleri = (av? : Av) : FormDegerleri => ({
    balikTuru : av?.balikTuru ?? "",
    agirlik : av ? sayiYaz(av.agirlik) : "",
    boy : av?.boy ? sayiYaz(av.boy) : "",
    yer : av?.yer ?? "",
    yem : av?.yem ?? "",
    notlar : av?.notlar ?? "",
    tarih : av?.tarih ?? Date.now(),
    fotograf : av?.fotografId ? {uri : av.fotografUrl ?? "", id : av.fotografId} : null,
});

// Av ekleme ve düzenleme formunun değerlerini ve kaydetme işlemini yönetir
// av verilirse o kayıt düzenlenir, verilmezse yeni kayıt eklenir
const useAvFormu = (av : Av | undefined, kapat : () => void) => {
    const [form, setForm] = useState(() => baslangicDegerleri(av));
    const [kaydediliyor, setKaydediliyor] = useState(false);

    const avEkle = useMutation(api.avlar.avEkle);
    const avGuncelle = useMutation(api.avlar.avGuncelle);
    const yuklemeAdresiAl = useMutation(api.avlar.fotografYuklemeAdresi);

    const degistir = (yeni : Partial<FormDegerleri>) => setForm((eski) => ({...eski, ...yeni}));

    const fotografEkle = async (kaynak : FotografKaynagi) => {
        try {
            const uri = await fotografSec(kaynak);
            if(uri) degistir({fotograf : {uri}});
        } catch (error) {
            console.log("Fotoğraf seçme hatası",error);
            uyar("HATA", error instanceof Error ? error.message : "Fotoğraf seçilemedi!");
        }
    };

    const fotografIdAl = async () => {
        if(!form.fotograf) return undefined;
        if(form.fotograf.id) return form.fotograf.id;
        const id = await fotografYukle(await yuklemeAdresiAl(), form.fotograf.uri);
        // Kaydetme başarısız olup tekrar denenirse fotoğraf ikinci kez yüklenmesin
        degistir({fotograf : {uri : form.fotograf.uri, id}});
        return id;
    };

    const kaydet = async () => {
        if(!form.balikTuru.trim() || !form.yer.trim()){
            uyar("Eksik bilgi", "Balık türü ve yer boş olamaz!");
            return;
        }
        const agirlik = sayiCevir(form.agirlik);
        if(agirlik === null){
            uyar("Hatalı ağırlık", "Ağırlık 0'dan büyük bir sayı olmalı! (Örn: 2,5)");
            return;
        }
        const boy = form.boy.trim() ? sayiCevir(form.boy) : undefined;
        if(boy === null){
            uyar("Hatalı boy", "Boy 0'dan büyük bir sayı olmalı! (Örn: 35)");
            return;
        }

        setKaydediliyor(true);
        try {
            const bilgiler = {
                balikTuru : form.balikTuru,
                agirlik,
                boy,
                yer : form.yer,
                yem : form.yem,
                notlar : form.notlar,
                avTarihi : form.tarih,
                fotografId : await fotografIdAl(),
            };
            if(av) await avGuncelle({id : av._id, ...bilgiler});
            else await avEkle(bilgiler);
            kapat();
        } catch (error) {
            console.log("Av kaydetme hatası",error);
            uyar("HATA", "Av kaydedilemedi! İnternet bağlantını kontrol edip tekrar dene.");
        } finally {
            setKaydediliyor(false);
        }
    };

    return {form, degistir, fotografEkle, kaydet, kaydediliyor};
};
export default useAvFormu
