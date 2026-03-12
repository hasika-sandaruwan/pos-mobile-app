import { StyleSheet, Text, View } from "react-native";

type Props = {
  name: string;
  address: string;
  salary: number;
};

export default function CustomerItem({ name, address, salary }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>{name}</Text>
      <Text>{address}</Text>
      <Text>Salary: {salary}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
