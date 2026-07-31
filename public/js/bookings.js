/*
  Oyera Auto Service Bay — Demo Bookings
  ---------------------------------------
  FRONT-END DEMO ONLY. Bookings are stored in the browser's localStorage.
  There is no server, so this data never leaves the visitor's own browser
  and is not shared between different people's computers.
*/

(function () {
  const BOOKINGS_KEY = "oas_bookings";

  function getBookings() {
    return JSON.parse(localStorage.getItem(BOOKINGS_KEY) || "[]");
  }

  function saveBookings(bookings) {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  }

  function createBooking({ customerEmail, customerName, phone, vehicle, service, message }) {
    const bookings = getBookings();
    const booking = {
      id: Date.now(),
      customerEmail,
      customerName,
      phone,
      vehicle,
      service,
      message,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };
    bookings.unshift(booking);
    saveBookings(bookings);
    return booking;
  }

  function getBookingsForCustomer(email) {
    return getBookings().filter((b) => b.customerEmail.toLowerCase() === email.toLowerCase());
  }

  function updateBookingStatus(id, status) {
    const bookings = getBookings().map((b) => (b.id === id ? { ...b, status } : b));
    saveBookings(bookings);
  }

  window.OASBookings = {
    getBookings,
    createBooking,
    getBookingsForCustomer,
    updateBookingStatus,
  };
})();
