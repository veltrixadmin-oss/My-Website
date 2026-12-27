/* ==========================================================================
   Veltrix Group Fleet Portal — Core Utilities & Calculators
   ========================================================================== */

window.VeltrixUtils = {
  inr(num) {
    return '₹' + Number(num || 0).toLocaleString('en-IN');
  },

  todayISO() {
    return new Date().toISOString().slice(0, 10);
  },

  escapeHTML(str) {
    return String(str || '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }
};

window.VeltrixCalc = {
  // Weight shortage (tons) & rupee deduction
  shortage(loadQty, receivedQty, ratePerTon) {
    const load = Number(loadQty) || 0;
    const rec = Number(receivedQty) || 0;
    if (rec <= 0 || rec >= load) return { tons: 0, amount: 0 };
    const tons = Number((load - rec).toFixed(3));
    return { tons, amount: Math.round(tons * (Number(ratePerTon) || 0)) };
  },

  // Detention charge
  detention(days, ratePerDay = 1500) {
    const d = Math.max(0, Number(days) || 0);
    return { days: d, amount: Math.round(d * (Number(ratePerDay) || 0)) };
  },

  // Distance, Mileage (km/L), and Net Profit per KM
  tripMetrics(trip) {
    const open = Number(trip.openingOdo) || 0;
    const close = Number(trip.closingOdo) || 0;
    const km = close > open ? close - open : 0;
    const liters = Number(trip.dieselLiters) || 0;
    const mileage = km > 0 && liters > 0 ? Number((km / liters).toFixed(2)) : 0;
    const totalExp = (trip.expenses || []).reduce((s, e) => s + (Number(e.amount) || 0), 0);
    const activeFare = trip.receivedQty > 0 ? trip.totalReceivedFare : trip.totalFare;
    const netProfit = activeFare + (Number(trip.detentionCharge) || 0) - totalExp;
    const profitPerKm = km > 0 ? Number((netProfit / km).toFixed(2)) : 0;
    return { km, mileage, totalExp, netProfit, profitPerKm };
  },

  // One-click WhatsApp payment reminder link
  whatsappReminder(trip, pendingAmount) {
    const phone = (trip.clientPhone || '').replace(/\D/g, '');
    const msg = `Hello ${trip.client}, this is a gentle reminder from Veltrix Group regarding Challan No. ${trip.challanNo || 'N/A'} (${trip.plate}, ${trip.origin} to ${trip.destination}). Pending balance: ₹${Number(pendingAmount || 0).toLocaleString('en-IN')}. Please confirm payment schedule. Thank you.`;
    return `https://wa.me/${phone ? '91' + phone.slice(-10) : ''}?text=${encodeURIComponent(msg)}`;
  }
};