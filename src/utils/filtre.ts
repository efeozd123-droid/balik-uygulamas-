import {Av, metniSadelestir} from "@/utils/av";

export type Siralama = "yeni" | "eski" | "agir";

export interface Filtre {
    arama : string;
    siralama : Siralama;
    sadeceSerbest : boolean;
}

export const BOS_FILTRE : Filtre = {arama : "", siralama : "yeni", sadeceSerbest : false};

const SIRALAMALAR : Record<Siralama, (a : Av, b : Av) => number> = {
    yeni : (a, b) => b.tarih - a.tarih,
    eski : (a, b) => a.tarih - b.tarih,
    agir : (a, b) => b.agirlik - a.agirlik,
};

// Türe, yere veya yeme göre arar, istenirse sadece geri bırakılanları seçer ve sıralar
export const avlariFiltrele = (avlar : Av[], filtre : Filtre) : Av[] => {
    const aranan = metniSadelestir(filtre.arama);
    return avlar
        .filter((av) => !filtre.sadeceSerbest || av.serbestBirakildi)
        .filter((av) => [av.balikTuru, av.yer, av.yem ?? ""]
            .some((alan) => metniSadelestir(alan).includes(aranan)))
        .sort(SIRALAMALAR[filtre.siralama]);
};
