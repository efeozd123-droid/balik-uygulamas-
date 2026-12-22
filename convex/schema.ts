import {defineSchema, defineTable} from "convex/server";
import {v} from "convex/values";

// Bir avın kullanıcı tarafından girilen alanları.
// Hem tabloda hem de ekleme/güncelleme fonksiyonlarında kullanılır.
export const avAlanlari = {
    balikTuru : v.string(),                       // Örn: Levrek, Çipura
    agirlik : v.number(),                         // kg cinsinden
    yer : v.string(),                             // Avın yapıldığı yer
    notlar : v.optional(v.string()),              // İsteğe bağlı not
    avTarihi : v.optional(v.number()),            // Avın yapıldığı gün (zaman damgası)
    boy : v.optional(v.number()),                 // cm cinsinden
    yem : v.optional(v.string()),                 // Örn: Karides, Silikon
    fotografId : v.optional(v.id("_storage")),    // Convex dosya deposundaki fotoğraf
};

export default defineSchema({
    // Her bir av kaydı bu tabloda tutulur
    avlar : defineTable({
        ...avAlanlari,
        serbestBirakildi : v.boolean(),           // Tut-bırak yapıldı mı?
    }),
});
