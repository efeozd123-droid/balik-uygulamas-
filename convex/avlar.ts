import {mutation, query} from "./_generated/server";
import {ConvexError, v} from "convex/values";

// En fazla kaç kayıt okunacağı (tablo büyüdükçe sorgu yavaşlamasın diye)
const MAKS_KAYIT = 500;

// Gelen verileri kontrol eden yardımcı fonksiyon
const veriKontrol = (balikTuru : string, agirlik : number, yer : string) => {
    if(!balikTuru.trim()) throw new ConvexError("Balık türü boş olamaz!");
    if(!yer.trim()) throw new ConvexError("Av yeri boş olamaz!");
    if(!Number.isFinite(agirlik) || agirlik <= 0) throw new ConvexError("Ağırlık 0'dan büyük olmalı!");
};

// Bütün avları okumak için (en yeni en üstte)
export const getAvlar = query({
    args : {},
    handler : async (ctx) => {
        const avlar = await ctx.db.query("avlar").order("desc").take(MAKS_KAYIT);
        return avlar;
    },
});

// Ekleme işlemi
export const avEkle = mutation({
    args : {
        balikTuru : v.string(),
        agirlik : v.number(),
        yer : v.string(),
        notlar : v.optional(v.string()),
    },
    handler : async (ctx, args) => {
        veriKontrol(args.balikTuru, args.agirlik, args.yer);
        const avId = await ctx.db.insert("avlar",{
            balikTuru : args.balikTuru.trim(),
            agirlik : args.agirlik,
            yer : args.yer.trim(),
            notlar : args.notlar?.trim() || undefined,
            serbestBirakildi : false,
        });
        return avId;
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

// Silme işlemi
export const avSil = mutation({
    args : {id : v.id("avlar")},
    handler : async (ctx, args) => {
        await ctx.db.delete(args.id);
    },
});

// Güncelleme işlemi
export const avGuncelle = mutation({
    args : {
        id : v.id("avlar"),
        balikTuru : v.string(),
        agirlik : v.number(),
        yer : v.string(),
        notlar : v.optional(v.string()),
    },
    handler : async (ctx, args) => {
        const av = await ctx.db.get(args.id);
        if(!av) throw new ConvexError("Av kaydı bulunamadı!");
        veriKontrol(args.balikTuru, args.agirlik, args.yer);
        await ctx.db.patch(args.id,{
            balikTuru : args.balikTuru.trim(),
            agirlik : args.agirlik,
            yer : args.yer.trim(),
            notlar : args.notlar?.trim() || undefined,
        });
    },
});

// Her şeyi silmek için işlem
export const avlariTemizle = mutation({
    args : {},
    handler : async (ctx) => {
        const avlar = await ctx.db.query("avlar").take(MAKS_KAYIT);
        for (const av of avlar){
            await ctx.db.delete(av._id);
        }
        return {deleteCount : avlar.length};
    },
});
