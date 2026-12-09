import { FlatList, Pressable, StyleSheet, TextInput, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { WARNA } from "@/constants/warna";
import { DAFTAR_RESEP } from "@/data/resep";
import KartuResep from "@/components/KartuResep";
import { useState } from "react";

export default function Beranda() {
  // Daftar id resep yang disimpan pengguna untuk dicoba nanti
  const [tersimpan, setTersimpan] = useState([]);
  const [kataKunci, setKataKunci] = useState("");

  // Simpan resep jika belum ada di daftar, batalkan jika sudah tersimpan
  function simpanResep(idResep) {
    const sudahTersimpan = tersimpan.includes(idResep);
    setTersimpan(sudahTersimpan ? tersimpan.filter((id) => id !== idResep) : [...tersimpan, idResep]);
  }
  const kata = kataKunci.toLowerCase();
  const resepTampil = DAFTAR_RESEP.filter((resep) => resep.name.toLowerCase().includes(kata) || resep.cuisine.toLowerCase().includes(kata));
  return (
    <View style={styles.layar}>
      <View style={styles.kepala}>
        <Text style={styles.sapaan}>Halo, selamat datang di Racik 👋</Text>
        <Text style={styles.judul}>Kamu mau masak apa untuk keluargamu hari ini?</Text>
        <View style={styles.kotakCari}>
          <Ionicons name="search" size={20} color={WARNA.teksRedup} />
          <TextInput style={styles.inputCari} placeholder="Cari resep..." placeholderTextColor={WARNA.teksRedup} value={kataKunci} onChangeText={setKataKunci} />
          {kataKunci !== "" && (
            <Pressable onPress={() => setKataKunci("")} hitSlop={8}>
              <Ionicons name="close-circle" size={20} color={WARNA.teksRedup} />
            </Pressable>
          )}
        </View>
        <Text style={styles.jumlah}>{resepTampil.length} resep ditemukan</Text>
      </View>
      <FlatList
        data={resepTampil}
        keyExtractor={(resep) => resep.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.barisKolom}
        contentContainerStyle={styles.isiDaftar}
        renderItem={({ item }) => <KartuResep resep={item} disimpan={tersimpan.includes(item.id)} onSimpan={() => simpanResep(item.id)} />}
        ListEmptyComponent={
          <View style={styles.kosong}>
            <Ionicons name="search-outline" size={56} color={WARNA.garis} />
            <Text style={styles.judulKosong}>Resep tidak ditemukan</Text>
            <Text style={styles.teksKosong}>Coba kata kunci lain, misalnya "pizza" atau "italian".</Text>
          </View>
        }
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
  kotakCari: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: WARNA.kartu,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: WARNA.garis,
    paddingHorizontal: 12,
  },
  jumlah: {
    fontSize: 13,
    color: WARNA.teksRedup,
    marginTop: 12,
    marginBottom: 12,
  },
  inputCari: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: WARNA.teks,
  },
  isiDaftar: {
    paddingHorizontal: 16,
  },
  barisKolom: {
    justifyContent: "space-between",
  },
  kosong: {
    alignItems: "center",
    paddingTop: 48,
    paddingHorizontal: 32,
  },
  judulKosong: {
    fontSize: 16,
    fontWeight: "bold",
    color: WARNA.teks,
    marginTop: 12,
  },
  teksKosong: {
    fontSize: 14,
    color: WARNA.teksRedup,
    textAlign: "center",
    marginTop: 4,
  },
});
