import {useCallback, useEffect, useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {HavaDurumu, havaDurumuGetir} from "@/utils/hava";

const KAYIT_ANAHTARI = "havaSehri";
const VARSAYILAN_SEHIR = "İstanbul";

// Seçilen şehrin hava durumunu getirir, son aranan şehri telefonda saklar
const useHavaDurumu = () => {
    const [hava, setHava] = useState<HavaDurumu | null>(null);
    const [hata, setHata] = useState<string | null>(null);
    const [yukleniyor, setYukleniyor] = useState(true);

    const sehirAra = useCallback(async (sehir : string) => {
        setYukleniyor(true);
        setHata(null);
        try {
            const sonuc = await havaDurumuGetir(sehir);
            setHava(sonuc);
            // Şehir kaydedilemese bile hava durumu gösterilmeye devam eder
            AsyncStorage.setItem(KAYIT_ANAHTARI, sonuc.sehir)
                .catch((error) => console.log("Şehir kaydedilemedi",error));
        } catch (error) {
            console.log("Hava durumu hatası",error);
            // fetch internet yokken TypeError fırlatır, onun mesajı kullanıcıya gösterilmez
            const bilinenHata = error instanceof Error && !(error instanceof TypeError);
            setHata(bilinenHata ? error.message : "İnternet bağlantını kontrol edip tekrar dene.");
        } finally {
            setYukleniyor(false);
        }
    }, []);

    useEffect(() => {
        AsyncStorage.getItem(KAYIT_ANAHTARI)
            .catch(() => null)
            .then((sehir) => sehirAra(sehir ?? VARSAYILAN_SEHIR));
    }, [sehirAra]);

    return {hava, hata, yukleniyor, sehirAra};
};
export default useHavaDurumu
