import { ScrollView, StyleSheet, Text, View } from "react-native";
import { WARNA } from "@/constants/warna";
import { DAFTAR_RESEP } from "@/data/resep";
import KartuResep from "@/components/KartuResep";

export default function Beranda() {
  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.isi}>
      <Text style={styles.sapaan}>Halo, selamat datang di Racik 👋</Text>
      <Text style={styles.judul}>Apa yang ingin kamu masak untuk keluargamu hari ini?</Text>
      <View style={styles.grid}>
        {DAFTAR_RESEP.map((resep) => (
          <KartuResep key={resep.id} resep={resep} />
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
