import React, {useState} from 'react'
import {useQuery} from "convex/react";
import {api} from "../../../convex/_generated/api";
import Bolum from "@/components/Bolum";
import DayiBilgisi from "@/components/DayiBilgisi";
import DayiSecici from "@/components/DayiSecici";
import KonusmaBalonu from "@/components/KonusmaBalonu";
import SayfaDuzeni from "@/components/SayfaDuzeni";
import {DAYILAR, turTavsiyesi} from "@/utils/dayilar";

// İlk açılışta avın serbest olduğu bir bölge seçili gelir
const ILK_DAYI = DAYILAR.find((dayi) => !dayi.avYasak) ?? DAYILAR[0];

const Tips = () => {
    const [dayi, setDayi] = useState(ILK_DAYI);

    // Kayıtlar gelmese bile bölge bilgileri görünür
    const avlar = useQuery(api.avlar.getAvlar);
    const ozelTavsiye = turTavsiyesi(avlar ?? []);

    return (
        <SayfaDuzeni baslik="Balıkçı Dayılar" ikon="chatbubbles">
            <DayiSecici secili={dayi} onSec={setDayi}/>
            <DayiBilgisi dayi={dayi}/>
            {ozelTavsiye && (
                <Bolum baslik={`En çok tuttuğun: ${ozelTavsiye.tur}`}>
                    <KonusmaBalonu metin={ozelTavsiye.metin}/>
                </Bolum>
            )}
        </SayfaDuzeni>
    )
}
export default Tips
