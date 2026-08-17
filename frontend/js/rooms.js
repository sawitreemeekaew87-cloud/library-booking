document.addEventListener('DOMContentLoaded', async () => {
  const list = document.querySelector('#roomList');
  const type = document.querySelector('#typeFilter');
  const capacity = document.querySelector('#capFilter');
  document.querySelector('#dateFilter').value = new Date().toISOString().slice(0, 10);

  await roomsReady;

  function render() {
    let data = rooms.filter(room => !type.value || room.type === type.value);
    const selectedCapacity = Number(capacity.value);
    if (selectedCapacity === 4) data = data.filter(room => roomCapacity(room) <= 4);
    if (selectedCapacity === 8) data = data.filter(room => roomCapacity(room) >= 5 && roomCapacity(room) <= 8);
    if (selectedCapacity === 100) data = data.filter(room => roomCapacity(room) >= 9);
    list.innerHTML = data.length ? data.map(room => roomCard(room, true)).join('') : '<div class="empty">ไม่พบห้องตามเงื่อนไขที่เลือก</div>';
  }

  type.onchange = render;
  capacity.onchange = render;
  render();
});
