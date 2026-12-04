import { Image, StyleSheet, Text, View } from "react-native";
import { WARNA } from "@/constants/warna";
import { DAFTAR_RESEP } from "@/data/resep";

export default function Beranda() {
  const resep = DAFTAR_RESEP[0]; // Mengambil resep pertama dari data

  return (
    <View style={styles.layar}>
      <Text style={styles.sapaan}>Halo, selamat datang di Racik 👋</Text>
      <Text style={styles.judul}>Apa yang ingin kamu masak untuk keluargamu hari ini?</Text>
      <View>
        <Image source={{ uri: resep.image }} style={{ width: 160, height: 160 }} />
        <Text>{resep.name}</Text>
        <Text>
          {resep.cuisine} · {resep.difficulty}
        </Text>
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
});
