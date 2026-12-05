import { StyleSheet, Text, View } from "react-native";
import { WARNA } from "@/constants/warna";
import { DAFTAR_RESEP } from "@/data/resep";
import KartuResep from "@/components/KartuResep";

export default function Beranda() {
  return (
    <View style={styles.layar}>
      <Text style={styles.sapaan}>Halo, selamat datang di Racik 👋</Text>
      <Text style={styles.judul}>Apa yang ingin kamu masak untuk keluargamu hari ini?</Text>
      <View style={styles.grid}>
        <KartuResep resep={DAFTAR_RESEP[0]} />
        <KartuResep resep={DAFTAR_RESEP[1]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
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
  wadahGambar: {
    backgroundColor: WARNA.latarGambar,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: "hidden",
  },
  gambar: {
    width: "100%",
    aspectRatio: 1,
  },
  info: {
    padding: 12,
    gap: 4,
  },
  asal: {
    fontSize: 11,
    fontWeight: "bold",
    color: WARNA.utama,
    textTransform: "uppercase",
  },
  nama: {
    fontSize: 14,
    fontWeight: "600",
    color: WARNA.teks,
    lineHeight: 18,
    minHeight: 36,
  },
  baris: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  waktu: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  teksWaktu: {
    fontSize: 13,
    fontWeight: "bold",
    color: WARNA.utama,
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  teksRating: {
    fontSize: 12,
    color: WARNA.teksRedup,
  },
  kesulitan: {
    fontSize: 12,
    color: WARNA.teksRedup,
  },
});
