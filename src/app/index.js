import { Image, StyleSheet, Text, View } from "react-native";
import { WARNA } from "@/constants/warna";
import { DAFTAR_RESEP } from "@/data/resep";

export default function Beranda() {
  const resep = DAFTAR_RESEP[0]; // Mengambil resep pertama dari data

  return (
    <View style={styles.layar}>
      <Text style={styles.sapaan}>Halo, selamat datang di Racik 👋</Text>
      <Text style={styles.judul}>Apa yang ingin kamu masak untuk keluargamu hari ini?</Text>
      <View style={styles.kartu}>
        <View style={styles.wadahGambar}>
          <Image source={{ uri: resep.image }} style={styles.gambar} resizeMode="cover" />
        </View>
        <View style={styles.info}>
          <Text style={styles.asal} numberOfLines={1}>
            {resep.cuisine}
          </Text>
          <Text style={styles.nama} numberOfLines={2}>
            {resep.name}
          </Text>
          <Text style={styles.kesulitan}>{resep.difficulty}</Text>
        </View>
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
  kartu: {
    width: "48%",
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    marginBottom: 16,
    boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.08)",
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
  kesulitan: {
    fontSize: 12,
    color: WARNA.teksRedup,
  },
});
