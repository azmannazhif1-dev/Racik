import { StyleSheet, Text, View } from "react-native";

export default function Beranda() {
  return (
    <View style={styles.layar}>
      <Text style={styles.judul}>Dapur sudah siap, let him cook</Text>
      <Text style={styles.keterangan}>Halo saya siap mengerjakan tugas 1 tentang resep masakan</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  judul: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  keterangan: {
    fontSize: 16,
    textAlign: "center",
  },
});
