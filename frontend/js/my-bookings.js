document.addEventListener('DOMContentLoaded', async () => {
  const list = document.querySelector('#bookingList');
  if (!localStorage.getItem('libraryToken')) {
    list.innerHTML = '<div class="empty">กรุณาเข้าสู่ระบบเพื่อดูรายการจอง<br><br><a class="btn btn-primary" href="login.html">เข้าสู่ระบบ</a></div>';
    return;
  }

  async function render() {
    try {
      const bookings = await apiRequest('/bookings');
      list.innerHTML = bookings.length ? bookings.map(booking => `<div class="booking-row"><div><div class="booking-name">${booking.room.name}</div><div class="booking-detail">${booking.purpose}</div></div><div><div>${new Intl.DateTimeFormat('th-TH', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(booking.date))}</div><div class="booking-detail">${booking.time}</div></div><div><span class="status">ยืนยันแล้ว</span><div class="booking-detail">${booking.people} คน</div></div><button class="btn btn-outline btn-danger btn-small" data-id="${booking._id}">ยกเลิก</button></div>`).join('') : '<div class="empty">ยังไม่มีรายการจอง<br><br><a class="btn btn-primary" href="rooms.html">เลือกห้องเพื่อเริ่มจอง</a></div>';
      list.querySelectorAll('button').forEach(button => {
        button.onclick = async () => {
          try {
            await apiRequest(`/bookings/${button.dataset.id}`, { method: 'DELETE' });
            toast('ยกเลิกรายการจองแล้ว');
            render();
          } catch (error) { toast(error.message); }
        };
      });
    } catch (error) {
      list.innerHTML = `<div class="empty">${error.message}</div>`;
    }
  }

  render();
});
