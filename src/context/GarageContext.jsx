import { createContext, useContext, useState } from "react";
import { initialCustomers, initialVehicles, initialJobCards } from "../data/seed";

const GarageContext = createContext(null);

export function GarageProvider({ children }) {
  const [customers, setCustomers] = useState(initialCustomers);
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [jobCards, setJobCards] = useState(initialJobCards);

  function addCustomer(data) {
    const nextId = "C" + String(customers.length + 1).padStart(3, "0");
    setCustomers((prev) => [...prev, { id: nextId, vehicles: 0, ...data }]);
  }

  function updateCustomer(id, data) {
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, ...data } : c)));
  }

  function deleteCustomer(id) {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
  }

  function addVehicle(data) {
    const nextId = "V" + String(vehicles.length + 1).padStart(3, "0");
    setVehicles((prev) => [...prev, { id: nextId, ...data }]);
    // owner ka vehicle count bhi badha do
    setCustomers((prev) =>
      prev.map((c) => (c.name === data.owner ? { ...c, vehicles: c.vehicles + 1 } : c))
    );
  }

  function updateVehicle(id, data) {
    setVehicles((prev) => prev.map((v) => (v.id === id ? { ...v, ...data } : v)));
  }

  function deleteVehicle(id) {
    setVehicles((prev) => prev.filter((v) => v.id !== id));
  }

  function addJobCard(data) {
    const nextNum = 1042 + jobCards.length + 1;
    setJobCards((prev) => [
      { id: "JC-" + nextNum, statusIndex: 0, createdOn: "14 Aug 2026", ...data },
      ...prev,
    ]);
  }

  function advanceJobCardStatus(id, maxIndex) {
    setJobCards((prev) =>
      prev.map((jc) =>
        jc.id === id && jc.statusIndex < maxIndex ? { ...jc, statusIndex: jc.statusIndex + 1 } : jc
      )
    );
  }

  return (
    <GarageContext.Provider
      value={{
        customers, addCustomer, updateCustomer, deleteCustomer,
        vehicles, addVehicle, updateVehicle, deleteVehicle,
        jobCards, addJobCard, advanceJobCardStatus,
      }}
    >
      {children}
    </GarageContext.Provider>
  );
}

export function useGarage() {
  const ctx = useContext(GarageContext);
  if (!ctx) throw new Error("useGarage must be used inside GarageProvider");
  return ctx;
}