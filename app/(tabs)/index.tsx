import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Button,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

import CustomerItem from "../components/CustomerItem";
import DashboardCard from "../components/DashboardCard";

import { getCustomers, getDashboardCounts } from "../services/dashboardService";

export default function DashboardScreen() {
  const router = useRouter();

  const [counts, setCounts] = useState({
    customers: 0,
    products: 0,
    orders: 0,
    users: 0,
  });

  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const countsData = await getDashboardCounts();
      const customerData = await getCustomers();

      setCounts(countsData);
      setCustomers(customerData);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const logout = async () => {
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("user");

    router.replace("/(auth)/login");
  };

  if (loading) {
    return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.cardsContainer}>
        <DashboardCard title="Customers" count={counts.customers} />
        <DashboardCard title="Products" count={counts.products} />
      </View>

      <View style={styles.cardsContainer}>
        <DashboardCard title="Orders" count={counts.orders} />
        <DashboardCard title="Users" count={counts.users} />
      </View>

      <Text style={styles.sectionTitle}>Customers</Text>

      <FlatList
        data={customers}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <CustomerItem
            name={item.name}
            address={item.address}
            salary={item.salary}
          />
        )}
      />

      <Button title="Logout" onPress={logout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f5f5f5",
  },
  cardsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 15,
  },
});
