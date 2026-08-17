document.addEventListener('DOMContentLoaded', async () => {
  if (!localStorage.getItem('libraryToken')) {
    toast('กรุณาเข้าสู่ระบบก่อนจองห้อง');
    setTimeout(() => location.href = 'login.html', 900);
    return;
  }

  const params = new URLSearchParams(location.search);
  const roomSelect = document.querySelector('#roomSelect');
  const date = document.querySelector('#bookingDate');
  const people = document.querySelector('#people');
  const timeBox = document.querySelector('#timeSlots');
  const slots = ['09:00 – 10:00', '10:00 – 11:00', '11:00 – 12:00', '13:00 – 14:00', '14:00 – 15:00', '15:00 – 16:00'];
  let chosenTime = slots[0];

  await roomsReady;
  if (!rooms.length) return;
  roomSelect.innerHTML = rooms.map(room => `<option value="${roomId(room)}">${room.name} (${roomCapacity(room)} คน)</option>`).join('');
  roomSelect.value = params.get('room') || roomId(rooms[0]);
  date.value = new Date().toISOString().slice(0, 10);

  function updateSummary() {
    const room = rooms.find(item => roomId(item) === roomSelect.value);
    document.querySelector('#summaryRoom').textContent = room ? room.name : '–';
    document.querySelector('#summaryDate').textContent = date.value ? new Intl.DateTimeFormat('th-TH', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(date.value)) : '–';
    document.querySelector('#summaryTime').textContent = chosenTime;
    document.querySelector('#summaryPeople').textContent = `${people.value} คน`;
  }

  function renderTimes() {
    timeBox.innerHTML = slots.map(time => `<button type="button" class="time ${time === chosenTime ? 'selected' : ''}" data-time="${time}">${time}</button>`).join('');
    timeBox.querySelectorAll('button').forEach(button => {
      button.onclick = () => { chosenTime = button.dataset.time; renderTimes(); updateSummary(); };
    });
  }

  roomSelect.onchange = updateSummary;
  date.onchange = updateSummary;
  people.oninput = updateSummary;
  renderTimes();
  updateSummary();

  document.querySelector('#bookingForm').onsubmit = async event => {
    event.preventDefault();
    try {
      await apiRequest('/bookings', {
        method: 'POST',
        body: JSON.stringify({ roomId: roomSelect.value, date: date.value, time: chosenTime, people: Number(people.value), purpose: document.querySelector('#purpose').value })
      });
      toast('บันทึกการจองเรียบร้อยแล้ว');
      setTimeout(() => location.href = 'my-bookings.html', 700);
    } catch (error) {
      toast(error.message);
    }
  };
});
