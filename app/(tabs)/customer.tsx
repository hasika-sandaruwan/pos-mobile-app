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

export default function Customer() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [modalVisible, setModalVisible] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    address: "",
    salary: "",
  });

  // LOAD CUSTOMERS
  const loadCustomers = async () => {
    try {
      const res = await API.get("/customers");
      setCustomers(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  // CREATE CUSTOMER
  const addCustomer = async () => {
    try {
      await API.post("/customers", {
        name: form.name,
        address: form.address,
        salary: Number(form.salary),
      });

      setModalVisible(false);
      resetForm();
      loadCustomers();
    } catch (error) {
      console.log(error);
    }
  };

  // UPDATE CUSTOMER
  const updateCustomer = async () => {
    try {
      await API.put(`/customers/${editingId}`, {
        name: form.name,
        address: form.address,
        salary: Number(form.salary),
      });

      setModalVisible(false);
      setEditingId(null);
      resetForm();
      loadCustomers();
    } catch (error) {
      console.log(error);
    }
  };

  // DELETE CUSTOMER
  const deleteCustomer = async (id: string) => {
    Alert.alert("Delete", "Are you sure?", [
      {
        text: "Cancel",
      },
      {
        text: "Delete",
        onPress: async () => {
          await API.delete(`/customers/${id}`);
          loadCustomers();
        },
      },
    ]);
  };

  // OPEN EDIT
  const editCustomer = (customer: any) => {
    setEditingId(customer._id);

    setForm({
      name: customer.name,
      address: customer.address,
      salary: String(customer.salary),
    });

    setModalVisible(true);
  };

  const resetForm = () => {
    setForm({
      name: "",
      address: "",
      salary: "",
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Customers</Text>
        <Button
          title="+ Add Customer"
          onPress={() => {
            resetForm();
            setEditingId(null);
            setModalVisible(true);
          }}
        />
      </View>

      <FlatList
        data={customers}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>{item.address}</Text>
            <Text>Salary: {item.salary}</Text>

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => editCustomer(item)}
              >
                <Text style={styles.btnText}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => deleteCustomer(item._id)}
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
            {editingId ? "Edit Customer" : "Add Customer"}
          </Text>

          <TextInput
            placeholder="Name"
            style={styles.input}
            value={form.name}
            onChangeText={(text) => setForm({ ...form, name: text })}
          />

          <TextInput
            placeholder="Address"
            style={styles.input}
            value={form.address}
            onChangeText={(text) => setForm({ ...form, address: text })}
          />

          <TextInput
            placeholder="Salary"
            keyboardType="numeric"
            style={styles.input}
            value={form.salary}
            onChangeText={(text) => setForm({ ...form, salary: text })}
          />

          <Button
            title={editingId ? "Update Customer" : "Create Customer"}
            onPress={editingId ? updateCustomer : addCustomer}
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
