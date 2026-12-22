import React from 'react'
import {useQuery} from "convex/react";
import {api} from "../../../convex/_generated/api";
import AylikGrafik from "@/components/AylikGrafik";
import Bolum from "@/components/Bolum";
import EmptyState from "@/components/EmptyState";
import GrupListesi from "@/components/GrupListesi";
import LoadingScreen from "@/components/LoadingScreen";
import ProgressStats from "@/components/ProgressStats";
import SayfaDuzeni from "@/components/SayfaDuzeni";
import {agirlikYaz} from "@/utils/av";
import {aylikAvlar, enVerimliler, turRekorlari} from "@/utils/istatistik";

const Stats = () => {
    const avlar = useQuery(api.avlar.getAvlar);
    if(avlar === undefined) return <LoadingScreen/>;

    return (
        <SayfaDuzeni baslik="İstatistik" ikon="stats-chart">
            {avlar.length === 0 ? (
                <EmptyState
                    ikon="stats-chart-outline"
                    baslik="Henüz Veri Yok"
                    aciklama="Av ekledikçe istatistiklerin burada görünecek"
                />
            ) : (
                <>
                    <ProgressStats avlar={avlar}/>
                    <Bolum baslik="Son 6 Ayın Avları">
                        <AylikGrafik aylar={aylikAvlar(avlar)}/>
                    </Bolum>
                    <GrupListesi
                        baslik="Tür Rekorları"
                        gruplar={turRekorlari(avlar)}
                        degerYaz={(grup) => agirlikYaz(grup.enAgir)}
                    />
                    <GrupListesi
                        baslik="En Verimli Yerler"
                        gruplar={enVerimliler(avlar, "yer")}
                        degerYaz={(grup) => `${grup.adet} av`}
                    />
                    <GrupListesi
                        baslik="En Çok Tutan Yemler"
                        gruplar={enVerimliler(avlar, "yem")}
                        degerYaz={(grup) => `${grup.adet} av`}
                    />
                </>
            )}
        </SayfaDuzeni>
    )
}
export default Stats
