import {expect, test} from "vitest";
import {Av} from "@/utils/av";
import {DAYILAR, turTavsiyesi} from "@/utils/dayilar";

const tut = (...turler : string[]) => turler.map((balikTuru) => ({balikTuru, agirlik : 1})) as Av[];

test("iç körfez bölgelerinde av bilgisi verilmez, yasak uyarısı çıkar", () => {
    const yasaklar = DAYILAR.filter(({bilgi}) => !bilgi);
    expect(yasaklar.map(({bolge}) => bolge)).toEqual(["Karantina", "Bostanlı"]);
    for (const {uyari} of yasaklar) expect(uyari).toContain("yasak");
});

test("her bölge bir kez geçer", () => {
    expect(new Set(DAYILAR.map(({bolge}) => bolge)).size).toBe(DAYILAR.length);
});

test("en çok tutulan türe göre tavsiye verir", () => {
    expect(turTavsiyesi(tut("Levrek", "LÜFER", "lüfer"))?.metin).toContain("çelik tel");
});

test("tavsiyesi olmayan tür atlanır, kayıt yoksa null döner", () => {
    expect(turTavsiyesi(tut("Köpekbalığı", "Köpekbalığı", "Çipura"))?.tur).toBe("Çipura");
    expect(turTavsiyesi(tut("Köpekbalığı"))).toBeNull();
    expect(turTavsiyesi([])).toBeNull();
});
