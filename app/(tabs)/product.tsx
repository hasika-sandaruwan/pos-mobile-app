import { useEffect, useState } from "react";
import {
    Alert,
    Button,
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import API from "../services/api";

export default function Product() {
  const [products, setProducts] = useState<any[]>([]);
  const [modalVisible, setModalVisible] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState({
    description: "",
    unitPrice: "",
    qtyOnHand: "",
  });

  // LOAD PRODUCTS
  const loadProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // CREATE PRODUCT
  const addProduct = async () => {
    try {
      await API.post("/products", {
        description: form.description,
        unitPrice: Number(form.unitPrice),
        qtyOnHand: Number(form.qtyOnHand),
      });

      setModalVisible(false);
      resetForm();
      loadProducts();
    } catch (error) {
      console.log(error);
    }
  };

  // UPDATE PRODUCT
  const updateProduct = async () => {
    try {
      await API.put(`/products/${editingId}`, {
        description: form.description,
        unitPrice: Number(form.unitPrice),
        qtyOnHand: Number(form.qtyOnHand),
      });

      setModalVisible(false);
      setEditingId(null);
      resetForm();
      loadProducts();
    } catch (error) {
      console.log(error);
    }
  };

  // DELETE PRODUCT
  const deleteProduct = async (id: string) => {
    Alert.alert("Delete", "Are you sure?", [
      { text: "Cancel" },
      {
        text: "Delete",
        onPress: async () => {
          await API.delete(`/products/${id}`);
          loadProducts();
        },
      },
    ]);
  };

  // EDIT PRODUCT
  const editProduct = (product: any) => {
    setEditingId(product._id);

    setForm({
      description: product.description,
      unitPrice: String(product.unitPrice),
      qtyOnHand: String(product.qtyOnHand),
    });

    setModalVisible(true);
  };

  const resetForm = () => {
    setForm({
      description: "",
      unitPrice: "",
      qtyOnHand: "",
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Products</Text>

        <Button
          title="+ Add Product"
          onPress={() => {
            resetForm();
            setEditingId(null);
            setModalVisible(true);
          }}
        />
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.description}</Text>

            <Text>Price: {item.unitPrice}</Text>
            <Text>Stock: {item.qtyOnHand}</Text>

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => editProduct(item)}
              >
                <Text style={styles.btnText}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => deleteProduct(item._id)}
              >
                <Text style={styles.btnText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* MODAL */}

      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modal}>
          <Text style={styles.modalTitle}>
            {editingId ? "Edit Product" : "Add Product"}
          </Text>

          <TextInput
            placeholder="Description"
            style={styles.input}
            value={form.description}
            onChangeText={(text) => setForm({ ...form, description: text })}
          />

          <TextInput
            placeholder="Unit Price"
            keyboardType="numeric"
            style={styles.input}
            value={form.unitPrice}
            onChangeText={(text) => setForm({ ...form, unitPrice: text })}
          />

          <TextInput
            placeholder="Qty On Hand"
            keyboardType="numeric"
            style={styles.input}
            value={form.qtyOnHand}
            onChangeText={(text) => setForm({ ...form, qtyOnHand: text })}
          />

          <Button
            title={editingId ? "Update Product" : "Create Product"}
            onPress={editingId ? updateProduct : addProduct}
          />
          <View style={{ marginBottom: 10 }}></View>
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

  name: {
    fontSize: 16,
    fontWeight: "bold",
  },

  actions: {
    flexDirection: "row",
    marginTop: 10,
  },

  editBtn: {
    backgroundColor: "#3498db",
    padding: 8,
    borderRadius: 5,
    marginRight: 10,
  },

  deleteBtn: {
    backgroundColor: "#e74c3c",
    padding: 8,
    borderRadius: 5,
  },

  btnText: {
    color: "#fff",
  },

  modal: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  modalTitle: {
    fontSize: 22,
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
  },
});
