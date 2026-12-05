import { Image, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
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
          <View style={styles.baris}>
            <View style={styles.waktu}>
              <Ionicons name="time-outline" size={14} color={WARNA.utama} />
              <Text style={styles.teksWaktu}>{resep.prepTimeMinutes + resep.cookTimeMinutes} menit</Text>
            </View>
            <View style={styles.rating}>
              <Ionicons name="star" size={14} color={WARNA.bintang} />
              <Text style={styles.teksRating}>{resep.rating.toFixed(1)}</Text>
            </View>
          </View>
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
