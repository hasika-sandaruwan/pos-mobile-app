import API from "./api";

export const getDashboardCounts = async () => {
  const res = await API.get("/dashboard/counts");
  console.log(res.data);
  return res.data.data;
};

export const getCustomers = async () => {
  const res = await API.get("/customers");
  return res.data.data;
};
