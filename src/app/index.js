import { ScrollView, StyleSheet, Text, View } from "react-native";
import { WARNA } from "@/constants/warna";
import { DAFTAR_RESEP } from "@/data/resep";
import KartuResep from "@/components/KartuResep";
import { useState } from "react";

export default function Beranda() {
  // Daftar id resep yang disimpan pengguna untuk dicoba nanti
  const [tersimpan, setTersimpan] = useState([]);

  // Simpan resep jika belum ada di daftar, batalkan jika sudah tersimpan
  function simpanResep(idResep) {
    const sudahTersimpan = tersimpan.includes(idResep);
    setTersimpan(sudahTersimpan ? tersimpan.filter((id) => id !== idResep) : [...tersimpan, idResep]);
  }

  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.isi}>
      <Text style={styles.sapaan}>Halo, selamat datang di Racik 👋</Text>
      <Text style={styles.judul}>Kamu mau masak apa untuk keluargamu hari ini?</Text>
      <View style={styles.grid}>
        {DAFTAR_RESEP.map((resep) => (
          <KartuResep key={resep.id} resep={resep} disimpan={tersimpan.includes(resep.id)} onSimpan={() => simpanResep(resep.id)} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
  },
  isi: {
    padding: 16,
  },
  sapaan: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  judul: {
    fontSize: 22,
    fontWeight: "bold",
    color: WARNA.teks,
    marginTop: 4,
    marginBottom: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
});
