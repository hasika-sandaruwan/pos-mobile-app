import { StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  count: number;
};

export default function DashboardCard({ title, count }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.count}>{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    margin: 8,
    borderRadius: 10,
    alignItems: "center",
    elevation: 3,
  },
  title: {
    fontSize: 16,
    color: "#555",
  },
  count: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 5,
  },
});
