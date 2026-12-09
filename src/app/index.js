import { FlatList, StyleSheet, Text, View } from "react-native";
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
    <View style={styles.layar}>
      <View style={styles.kepala}>
        <Text style={styles.sapaan}>Halo, selamat datang di Racik 👋</Text>
        <Text style={styles.judul}>Kamu mau masak apa untuk keluargamu hari ini?</Text>
      </View>
      <FlatList
        data={DAFTAR_RESEP}
        keyExtractor={(resep) => resep.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.barisKolom}
        contentContainerStyle={styles.isiDaftar}
        renderItem={({ item }) => <KartuResep resep={item} disimpan={tersimpan.includes(item.id)} onSimpan={() => simpanResep(item.id)} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
  },
  kepala: {
    paddingHorizontal: 16,
    paddingTop: 16,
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
  isiDaftar: {
    paddingHorizontal: 16,
  },
  barisKolom: {
    justifyContent: "space-between",
  },
});
