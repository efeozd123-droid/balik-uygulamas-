/// <reference types="vite/client" />
import {convexTest} from "convex-test";
import {describe, expect, test} from "vitest";
import {api} from "../convex/_generated/api";
import schema from "../convex/schema";
import {hepsiniSil} from "@/utils/av";

const moduller = import.meta.glob("../convex/**/*.*s");
const LEVREK = {balikTuru : "Levrek", agirlik : 2.5, yer : "Boğaz"};
const GUN = 24 * 60 * 60 * 1000;

const kur = () => convexTest(schema, moduller);
const fotografKoy = (t : ReturnType<typeof kur>) =>
    t.run((ctx) => ctx.storage.store(new Blob(["foto"])));
const fotografVarMi = (t : ReturnType<typeof kur>, id : Awaited<ReturnType<typeof fotografKoy>>) =>
    t.run(async (ctx) => (await ctx.storage.getUrl(id)) !== null);

describe("av ekleme", () => {
    test("bütün alanlarla kaydeder ve boşlukları temizler", async () => {
        const t = kur();
        const fotografId = await fotografKoy(t);
        const avTarihi = Date.now() - 3 * GUN;
        await t.mutation(api.avlar.avEkle, {
            ...LEVREK, balikTuru : " Levrek ", yem : " Karides ", notlar : "  ", boy : 45, avTarihi, fotografId,
        });
        const [av] = await t.query(api.avlar.getAvlar);
        expect(av).toMatchObject({
            balikTuru : "Levrek", yem : "Karides", boy : 45, tarih : avTarihi, serbestBirakildi : false,
        });
        expect(av.notlar).toBeUndefined();
        expect(av.fotografUrl).toEqual(expect.any(String));
    });

    test.each([
        ["boş tür", {balikTuru : " "}],
        ["boş yer", {yer : ""}],
        ["sıfır ağırlık", {agirlik : 0}],
        ["eksi boy", {boy : -1}],
        ["gelecek tarih", {avTarihi : Date.now() + 3 * GUN}],
    ])("%s kabul edilmez", async (_ad, hatali) => {
        const t = kur();
        await expect(t.mutation(api.avlar.avEkle, {...LEVREK, ...hatali})).rejects.toThrow();
        expect(await t.query(api.avlar.getAvlar)).toHaveLength(0);
    });
});

test("yeni alanları olmayan eski kayıt eklenme tarihiyle okunur", async () => {
    const t = kur();
    await t.run((ctx) => ctx.db.insert("avlar", {...LEVREK, serbestBirakildi : true}));
    const [av] = await t.query(api.avlar.getAvlar);
    expect(av.tarih).toBe(av._creationTime);
    expect(av.fotografUrl).toBeNull();
});

test("liste av tarihine göre sıralanır", async () => {
    const t = kur();
    await t.mutation(api.avlar.avEkle, {...LEVREK, yer : "yeni", avTarihi : Date.now() - GUN});
    await t.mutation(api.avlar.avEkle, {...LEVREK, yer : "eski", avTarihi : Date.now() - 5 * GUN});
    const avlar = await t.query(api.avlar.getAvlar);
    expect(avlar.map((av) => av.yer)).toEqual(["yeni", "eski"]);
});

describe("av güncelleme", () => {
    test("fotoğraf değişince eskisi silinir", async () => {
        const t = kur();
        const eski = await fotografKoy(t);
        const yeni = await fotografKoy(t);
        const id = await t.mutation(api.avlar.avEkle, {...LEVREK, fotografId : eski});
        await t.mutation(api.avlar.avGuncelle, {id, ...LEVREK, fotografId : yeni});
        expect(await fotografVarMi(t, eski)).toBe(false);
        expect(await fotografVarMi(t, yeni)).toBe(true);
    });

    test("fotoğraf aynıysa korunur, boşaltılan alanlar silinir", async () => {
        const t = kur();
        const fotografId = await fotografKoy(t);
        const id = await t.mutation(api.avlar.avEkle, {...LEVREK, fotografId, boy : 40, yem : "Midye", notlar : "x"});
        await t.mutation(api.avlar.avGuncelle, {id, ...LEVREK, agirlik : 3, fotografId});
        const [av] = await t.query(api.avlar.getAvlar);
        expect(await fotografVarMi(t, fotografId)).toBe(true);
        expect(av.agirlik).toBe(3);
        expect([av.boy, av.yem, av.notlar]).toEqual([undefined, undefined, undefined]);
    });
});

test("geri bırakıldı işareti açılıp kapanır", async () => {
    const t = kur();
    const id = await t.mutation(api.avlar.avEkle, LEVREK);
    await t.mutation(api.avlar.toggleSerbestBirakildi, {id});
    expect((await t.query(api.avlar.getAvlar))[0].serbestBirakildi).toBe(true);
    await t.mutation(api.avlar.toggleSerbestBirakildi, {id});
    expect((await t.query(api.avlar.getAvlar))[0].serbestBirakildi).toBe(false);
});

test("av silinince fotoğrafı da silinir", async () => {
    const t = kur();
    const fotografId = await fotografKoy(t);
    const id = await t.mutation(api.avlar.avEkle, {...LEVREK, fotografId});
    await t.mutation(api.avlar.avSil, {id});
    expect(await t.query(api.avlar.getAvlar)).toHaveLength(0);
    expect(await fotografVarMi(t, fotografId)).toBe(false);
});

test("sıfırlama bütün kayıtları ve fotoğrafları siler", async () => {
    const t = kur();
    const fotografId = await fotografKoy(t);
    await t.mutation(api.avlar.avEkle, {...LEVREK, fotografId});
    await t.mutation(api.avlar.avEkle, LEVREK);
    expect(await t.mutation(api.avlar.avlariTemizle)).toEqual({deleteCount : 2});
    expect(await fotografVarMi(t, fotografId)).toBe(false);
});

describe("500'den fazla kayıt", () => {
    const cokKayitliKur = async () => {
        const t = kur();
        await t.run(async (ctx) => {
            for (let i = 0; i < 501; i++) await ctx.db.insert("avlar", {...LEVREK, serbestBirakildi : false});
        });
        return t;
    };

    test("listede hepsi görünür", async () => {
        const t = await cokKayitliKur();
        expect(await t.query(api.avlar.getAvlar)).toHaveLength(501);
    });

    test("sıfırlama hiç kayıt bırakmaz ve toplam sayıyı döner", async () => {
        const t = await cokKayitliKur();
        expect(await hepsiniSil(() => t.mutation(api.avlar.avlariTemizle))).toBe(501);
        expect(await t.query(api.avlar.getAvlar)).toHaveLength(0);
    });
});
