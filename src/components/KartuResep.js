import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { WARNA } from "@/constants/warna";

function tingkatKesulitan(kesulitan) {
  if (kesulitan === "Easy") {
    return { teks: WARNA.mudah, latar: WARNA.mudahMuda };
  }
  return { teks: WARNA.sedang, latar: WARNA.sedangMuda };
}

export default function KartuResep({ resep, disimpan, onSimpan }) {
  const warna = tingkatKesulitan(resep.difficulty);
  return (
    <View style={styles.kartu}>
      <View style={styles.wadahGambar}>
        <Image source={{ uri: resep.image }} style={styles.gambar} resizeMode="cover" />
        <Pressable style={[styles.tombolSimpan, disimpan && styles.tombolSimpanAktif]} onPress={onSimpan} hitSlop={8}>
          <Ionicons name={disimpan ? "bookmark" : "bookmark-outline"} size={18} color={disimpan ? WARNA.kartu : WARNA.utama} />
        </Pressable>
      </View>
      <View style={styles.info}>
        <Text style={styles.asal} numberOfLines={1}>
          {resep.cuisine}
        </Text>
        <Text style={styles.nama} numberOfLines={2}>
          {resep.name}
        </Text>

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
        <Text style={[styles.kesulitan, { color: warna.teks, backgroundColor: warna.latar }]}>{resep.difficulty}</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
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
  tombolSimpan: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: WARNA.kartu,
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0px 1px 4px rgba(0, 0, 0, 0.12)",
  },
  tombolSimpanAktif: {
    backgroundColor: WARNA.utama,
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
    alignSelf: "flex-start",
    fontSize: 11,
    fontWeight: "bold",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    overflow: "hidden",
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
});
