import React from 'react'
import SayfaDuzeni from "@/components/SayfaDuzeni";
import Tercihler from "@/components/Tercihler";
import Tehlike from "@/components/Tehlike";

const Settings = () => (
    <SayfaDuzeni baslik="Ayarlar" ikon="settings">
        <Tercihler/>
        <Tehlike/>
    </SayfaDuzeni>
)
export default Settings
