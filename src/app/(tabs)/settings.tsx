import React from 'react'
import SayfaDuzeni from "@/components/SayfaDuzeni";
import HakkindaBaglantisi from "@/components/HakkindaBaglantisi";
import Tercihler from "@/components/Tercihler";
import Tehlike from "@/components/Tehlike";

const Settings = () => (
    <SayfaDuzeni baslik="Ayarlar" ikon="settings">
        <Tercihler/>
        <HakkindaBaglantisi/>
        <Tehlike/>
    </SayfaDuzeni>
)
export default Settings
