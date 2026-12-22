import {mutation, query} from "./_generated/server";
import {ConvexError, v} from "convex/values";
import {avAlanlari} from "./schema";

// Listede en fazla kaç kayıt okunacağı (Convex bir sorguda en çok 4096 okumaya izin verir,
// fotoğraf adresleri de okuma sayılabileceği için pay bırakılır)
const MAKS_KAYIT = 2000;

// Sıfırlamada tek seferde kaç kayıt silineceği
const SILME_ADEDI = 500;

// Telefonun saati biraz ileri olabilir, bu yüzden bir günlük pay bırakılır
const BIR_GUN = 24 * 60 * 60 * 1000;

type AvBilgisi = {
    balikTuru : string;
    agirlik : number;
    yer : string;
    notlar? : string;
    avTarihi? : number;
    boy? : number;
    yem? : string;
};

const pozitifMi = (sayi : number) => Number.isFinite(sayi) && sayi > 0;

// Gelen verileri kontrol eden yardımcı fonksiyon
const veriKontrol = (av : AvBilgisi) => {
    if(!av.balikTuru.trim()) throw new ConvexError("Balık türü boş olamaz!");
    if(!av.yer.trim()) throw new ConvexError("Av yeri boş olamaz!");
    if(!pozitifMi(av.agirlik)) throw new ConvexError("Ağırlık 0'dan büyük olmalı!");
    if(av.boy !== undefined && !pozitifMi(av.boy)) throw new ConvexError("Boy 0'dan büyük olmalı!");
    if(av.avTarihi !== undefined && !(av.avTarihi <= Date.now() + BIR_GUN)){
        throw new ConvexError("Av tarihi gelecekte olamaz!");
    }
};

// Yazıların başındaki ve sonundaki boşlukları siler, boş olanları kaydetmez
const veriTemizle = <T extends AvBilgisi>(av : T) => ({
    ...av,
    balikTuru : av.balikTuru.trim(),
    yer : av.yer.trim(),
    notlar : av.notlar?.trim() || undefined,
    yem : av.yem?.trim() || undefined,
});

// Bütün avları okumak için (av tarihi en yeni olan en üstte)
export const getAvlar = query({
    args : {},
    handler : async (ctx) => {
        const kayitlar = await ctx.db.query("avlar").order("desc").take(MAKS_KAYIT);
        const avlar = await Promise.all(kayitlar.map(async (av) => ({
            ...av,
            // Tarih alanı olmayan eski kayıtlarda eklenme tarihi kullanılır
            tarih : av.avTarihi ?? av._creationTime,
            fotografUrl : av.fotografId ? await ctx.storage.getUrl(av.fotografId) : null,
        })));
        return avlar.sort((a, b) => b.tarih - a.tarih);
    },
});

// Fotoğrafın yükleneceği tek kullanımlık adresi oluşturur
export const fotografYuklemeAdresi = mutation({
    args : {},
    handler : async (ctx) => await ctx.storage.generateUploadUrl(),
});

// Ekleme işlemi
export const avEkle = mutation({
    args : avAlanlari,
    handler : async (ctx, args) => {
        veriKontrol(args);
        return await ctx.db.insert("avlar",{...veriTemizle(args), serbestBirakildi : false});
    },
});

// Güncelleme işlemi (gönderilmeyen isteğe bağlı alanlar kayıttan silinir)
export const avGuncelle = mutation({
    args : {id : v.id("avlar"), ...avAlanlari},
    handler : async (ctx, {id, ...yeniAv}) => {
        const eskiAv = await ctx.db.get(id);
        if(!eskiAv) throw new ConvexError("Av kaydı bulunamadı!");
        veriKontrol(yeniAv);
        await ctx.db.patch(id,{
            ...veriTemizle(yeniAv),
            avTarihi : yeniAv.avTarihi,
            boy : yeniAv.boy,
            fotografId : yeniAv.fotografId,
        });
        // Fotoğraf değiştiyse veya kaldırıldıysa eskisini depodan sil
        if(eskiAv.fotografId && eskiAv.fotografId !== yeniAv.fotografId){
            await ctx.storage.delete(eskiAv.fotografId);
        }
    },
});

// Serbest bırakıldı ya da bırakılmadı olarak işaretleme
export const toggleSerbestBirakildi = mutation({
    args : {id : v.id("avlar")},
    handler : async (ctx, args) => {
        const av = await ctx.db.get(args.id);
        if(!av) throw new ConvexError("Av kaydı bulunamadı!");
        await ctx.db.patch(args.id,{serbestBirakildi : !(av.serbestBirakildi)});
    },
});

// Silme işlemi (varsa fotoğrafı da silinir)
export const avSil = mutation({
    args : {id : v.id("avlar")},
    handler : async (ctx, args) => {
        const av = await ctx.db.get(args.id);
        if(!av) return;
        if(av.fotografId) await ctx.storage.delete(av.fotografId);
        await ctx.db.delete(args.id);
    },
});

// Her şeyi silmek için işlem (tek seferde SILME_ADEDI kadar siler, kayıt kalmayınca 0 döner)
export const avlariTemizle = mutation({
    args : {},
    handler : async (ctx) => {
        const avlar = await ctx.db.query("avlar").take(SILME_ADEDI);
        for (const av of avlar){
            if(av.fotografId) await ctx.storage.delete(av.fotografId);
            await ctx.db.delete(av._id);
        }
        return {deleteCount : avlar.length};
    },
});
