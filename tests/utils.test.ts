import {describe, expect, test} from "vitest";
import {Av, metniSadelestir, sayiCevir, sayiYaz, tarihYaz} from "@/utils/av";
import {avlariFiltrele, BOS_FILTRE} from "@/utils/filtre";
import {aylikAvlar, enVerimliler, ozetHesapla, turRekorlari} from "@/utils/istatistik";

const av = (bilgi : Partial<Av>) => ({
    balikTuru : "Levrek", agirlik : 1, yer : "Boğaz", serbestBirakildi : false,
    tarih : new Date(2026, 11, 1).getTime(), ...bilgi,
}) as Av;

const AVLAR = [
    av({balikTuru : "Levrek", agirlik : 2, yer : "Boğaz", yem : "Karides", tarih : new Date(2026, 11, 5).getTime()}),
    av({balikTuru : "levrek", agirlik : 3.5, yer : "İzmir", yem : "Silikon", tarih : new Date(2026, 9, 5).getTime()}),
    av({balikTuru : "Lüfer", agirlik : 1, yer : "boğaz", serbestBirakildi : true, tarih : new Date(2025, 11, 5).getTime()}),
];

test("sayı çevirme", () => {
    expect(sayiCevir("2,5")).toBe(2.5);
    expect(sayiCevir(" 2.5 ")).toBe(2.5);
    for (const hatali of ["", "abc", "2abc", "0", "-1"]) expect(sayiCevir(hatali)).toBeNull();
    expect(sayiYaz(2.456)).toBe("2,46");
    expect(tarihYaz(new Date(2026, 0, 5).getTime())).toBe("05.01.2026");
});

test("Türkçe harfler aramada eşitlenir", () => {
    expect(metniSadelestir("LÜFER")).toBe("lufer");
    expect(metniSadelestir("İZMİR")).toBe(metniSadelestir("ızmir"));
});

describe("filtre", () => {
    const ara = (degisen : object) => avlariFiltrele(AVLAR, {...BOS_FILTRE, ...degisen}).map((a) => a.agirlik);
    test("arama tür, yer ve yemde çalışır", () => {
        expect(ara({arama : "lufer"})).toEqual([1]);
        expect(ara({arama : "izmir"})).toEqual([3.5]);
        expect(ara({arama : "kari"})).toEqual([2]);
        expect(ara({arama : "yok"})).toEqual([]);
    });
    test("sıralama ve geri bırakılanlar", () => {
        expect(ara({})).toEqual([2, 3.5, 1]);
        expect(ara({siralama : "eski"})).toEqual([1, 3.5, 2]);
        expect(ara({siralama : "agir"})).toEqual([3.5, 2, 1]);
        expect(ara({sadeceSerbest : true})).toEqual([1]);
    });
});

describe("istatistik", () => {
    test("özet", () => {
        expect(ozetHesapla(AVLAR)).toMatchObject({toplamAv : 3, toplamAgirlik : 6.5, serbestSayisi : 1});
        expect(ozetHesapla([]).enAgir).toBeNull();
    });
    test("tür rekorları büyük/küçük harfe takılmaz", () => {
        expect(turRekorlari(AVLAR).map((g) => [g.ad, g.adet, g.enAgir])).toEqual([["Levrek", 2, 3.5], ["Lüfer", 1, 1]]);
    });
    test("en verimli yer ve yem", () => {
        expect(enVerimliler(AVLAR, "yer")[0]).toMatchObject({ad : "Boğaz", adet : 2});
        expect(enVerimliler(AVLAR, "yem").map((g) => g.ad)).toEqual(["Silikon", "Karides"]);
    });
    test("son 6 ay, geçen yılın aynı ayı sayılmaz", () => {
        const aylar = aylikAvlar(AVLAR, new Date(2026, 11, 22));
        expect(aylar.map((a) => a.ay)).toEqual(["Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"]);
        expect(aylar.map((a) => a.adet)).toEqual([0, 0, 0, 1, 0, 1]);
    });
});
