(function () {
  const config = window.THEME_CONFIG || {
    storageKey: "veltrix-theme",
    validThemes: ["navy", "light", "dark", "ocean"],
    getPreferredTheme: () => localStorage.getItem("veltrix-theme") || "navy",
  };

  function applyTheme(theme) {
    const safe = config.validThemes.includes(theme) ? theme : "navy";
    document.documentElement.setAttribute("data-theme", safe);
    document.querySelectorAll("[data-theme-select]").forEach((el) => {
      el.value = safe;
    });
  }

  function setTheme(theme) {
    const safe = config.validThemes.includes(theme) ? theme : "navy";
    try {
      localStorage.setItem(config.storageKey, safe);
    } catch (_) {}
    applyTheme(safe);
  }

  function initTheme() {
    applyTheme(config.getPreferredTheme());
    document.querySelectorAll("[data-theme-select]").forEach((el) => {
      el.addEventListener("change", (e) => setTheme(e.target.value));
    });
    window.addEventListener("storage", (e) => {
      if (e.key === config.storageKey) {
        applyTheme(e.newValue || "navy");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTheme);
  } else {
    initTheme();
  }

  // --- Veltrix Group Shared Data Store & Auto-Calculation Engine ---
  const KEYS = {
    trucks: "veltrix-trucks",
    trips: "veltrix-trips",
    transactions: "veltrix-transactions",
  };

  const DEFAULT_TRUCKS = [
    { id: "TRK-101", plateNo: "CG-12-AW-4521", type: "16-Wheeler Tip Trailer", capacity: 35, driver: "Rajesh Verma", status: "active" },
    { id: "TRK-102", plateNo: "CG-12-BX-8840", type: "12-Wheeler Hyva", capacity: 25, driver: "Amit Patel", status: "active" },
    { id: "TRK-103", plateNo: "CG-04-MN-2219", type: "10-Wheeler Truck", capacity: 18, driver: "Suresh Sahu", status: "maintenance" },
  ];

  const DEFAULT_TRIPS = [
    {
      id: "VLT-2026-001",
      vehicleId: "CG-12-AW-4521",
      customer: "Korba Thermal Power Ltd",
      source: "Korba",
      destination: "Raipur",
      ratePerTon: 650,
      quantity: 32,
      advanceReceived: 12000,
      expenses: [
        { type: "Diesel", amount: 5200, date: "2026-12-18" },
        { type: "Toll", amount: 650, date: "2026-12-18" },
      ],
      status: "completed",
    },
    {
      id: "VLT-2026-002",
      vehicleId: "CG-12-BX-8840",
      customer: "Bilaspur Steel & Alloys",
      source: "Korba",
      destination: "Bilaspur",
      ratePerTon: 480,
      quantity: 24,
      advanceReceived: 5000,
      expenses: [{ type: "Diesel", amount: 2800, date: "2026-12-19" }],
      status: "ongoing",
    },
  ];

  const DEFAULT_TX = [
    { id: "TX-1", tripId: "VLT-2026-001", type: "expense", category: "Diesel", amount: 5200, mode: "UPI", date: "2026-12-18" },
    { id: "TX-2", tripId: "VLT-2026-001", type: "expense", category: "Toll", amount: 650, mode: "Cash", date: "2026-12-18" },
    { id: "TX-3", tripId: "VLT-2026-002", type: "expense", category: "Diesel", amount: 2800, mode: "UPI", date: "2026-12-19" },
  ];

  function load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) {
        localStorage.setItem(key, JSON.stringify(fallback));
        return JSON.parse(JSON.stringify(fallback));
      }
      return JSON.parse(raw);
    } catch (_) {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function save(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (_) {}
  }

  function calculateTripFinances(trip) {
    const rate = Number(trip.ratePerTon) || 0;
    const qty = Number(trip.quantity) || 0;
    const advance = Number(trip.advanceReceived) || 0;
    const expenses = Array.isArray(trip.expenses) ? trip.expenses : [];

    const totalFreight = rate * qty;
    const totalExpense = expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
    const netProfit = totalFreight - totalExpense;
    const pendingAmount = totalFreight - advance;

    return { totalFreight, totalExpense, netProfit, pendingAmount };
  }

  function formatINR(num) {
    return "₹" + (Number(num) || 0).toLocaleString("en-IN");
  }

  window.Veltrix = {
    setTheme,
    formatINR,
    calculateTripFinances,
    getTrucks: () => load(KEYS.trucks, DEFAULT_TRUCKS),
    saveTrucks: (data) => save(KEYS.trucks, data),
    getTrips: () => load(KEYS.trips, DEFAULT_TRIPS),
    saveTrips: (data) => save(KEYS.trips, data),
    getTransactions: () => load(KEYS.transactions, DEFAULT_TX),
    saveTransactions: (data) => save(KEYS.transactions, data),
  };
})();