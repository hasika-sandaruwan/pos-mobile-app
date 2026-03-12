import { useEffect, useState } from "react";
import {
    Button,
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { Picker } from "@react-native-picker/picker";

import API from "../services/api";

export default function Order() {
  const [orders, setOrders] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);

  const [modalVisible, setModalVisible] = useState(false);

  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");

  const [quantity, setQuantity] = useState("");
  const [cart, setCart] = useState<any[]>([]);

  // LOAD DATA
  const loadData = async () => {
    const orderRes = await API.get("/orders");
    const customerRes = await API.get("/customers");
    const productRes = await API.get("/products");

    setOrders(orderRes.data.data);
    setCustomers(customerRes.data.data);
    setProducts(productRes.data.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  // ADD ITEM TO CART
  const addItem = () => {
    const product = products.find((p) => p._id === selectedProduct);

    const item = {
      product: selectedProduct,
      description: product.description,
      quantity: Number(quantity),
      price: product.unitPrice,
    };

    setCart([...cart, item]);

    setQuantity("");
  };

  // CREATE ORDER
  const placeOrder = async () => {
    const payload = {
      customer: selectedCustomer,
      productDetails: cart.map((item) => ({
        product: item.product,
        quantity: item.quantity,
      })),
    };

    await API.post("/orders", payload);

    setModalVisible(false);
    setCart([]);

    loadData();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Orders</Text>

        <Button title="+ Create Order" onPress={() => setModalVisible(true)} />
      </View>

      {/* ORDER LIST */}

      <FlatList
        data={orders}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.customer}>Customer: {item.customer?.name}</Text>

            <Text>Address: {item.customer?.address}</Text>

            <Text style={styles.section}>Items:</Text>

            {item.productDetails.map((p: any, index: number) => (
              <View key={index}>
                <Text>
                  {p.product.description} × {p.quantity}
                </Text>
                <Text>Price: {p.price}</Text>
              </View>
            ))}

            <Text style={styles.total}>Total: {item.totalAmount}</Text>
          </View>
        )}
      />

      {/* CREATE ORDER MODAL */}

      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modal}>
          <Text style={styles.modalTitle}>Create Order</Text>

          {/* CUSTOMER DROPDOWN */}

          <Text>Select Customer</Text>

          <Picker
            selectedValue={selectedCustomer}
            onValueChange={(value) => setSelectedCustomer(value)}
          >
            <Picker.Item label="Select Customer" value="" />

            {customers.map((c) => (
              <Picker.Item key={c._id} label={c.name} value={c._id} />
            ))}
          </Picker>

          {/* PRODUCT DROPDOWN */}

          <Text>Select Product</Text>

          <Picker
            selectedValue={selectedProduct}
            onValueChange={(value) => setSelectedProduct(value)}
          >
            <Picker.Item label="Select Product" value="" />

            {products.map((p) => (
              <Picker.Item key={p._id} label={p.description} value={p._id} />
            ))}
          </Picker>

          <TextInput
            placeholder="Quantity"
            keyboardType="numeric"
            style={styles.input}
            value={quantity}
            onChangeText={setQuantity}
          />

          <Button title="Add Item" onPress={addItem} />

          {/* CART */}

          <Text style={styles.section}>Cart</Text>

          {cart.map((item, index) => (
            <Text key={index}>
              {item.description} × {item.quantity}
            </Text>
          ))}

          <Button title="Place Order" onPress={placeOrder} />

          <Button title="Close" onPress={() => setModalVisible(false)} />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f2f2f2",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },

  customer: {
    fontWeight: "bold",
    fontSize: 16,
  },

  section: {
    marginTop: 10,
    fontWeight: "bold",
  },

  total: {
    marginTop: 10,
    fontWeight: "bold",
    fontSize: 16,
  },

  modal: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },

  modalTitle: {
    fontSize: 22,
    textAlign: "center",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginVertical: 10,
    borderRadius: 6,
  },
});
