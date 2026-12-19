import {defineSchema, defineTable} from "convex/server";
import {v} from "convex/values";

export default defineSchema({
    // Her bir av kaydı bu tabloda tutulur
    avlar : defineTable({
        balikTuru : v.string(),               // Örn: Levrek, Çipura
        agirlik : v.number(),                 // kg cinsinden
        yer : v.string(),                     // Avın yapıldığı yer
        notlar : v.optional(v.string()),      // İsteğe bağlı not
        serbestBirakildi : v.boolean(),       // Tut-bırak yapıldı mı?
    }),
});
