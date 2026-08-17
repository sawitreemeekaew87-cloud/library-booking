const API_BASE = 'http://localhost:5000/api';
const roomVisuals = [
  { icon: '📖', color: '' },
  { icon: '💬', color: 'orange' },
  { icon: '✦', color: 'purple' },
  { icon: '⌘', color: '' },
  { icon: '⌨', color: 'purple' },
  { icon: '☕', color: 'orange' }
];

let rooms = [];

async function apiRequest(path, options = {}) {
  const token = localStorage.getItem('libraryToken');
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้');
  return data;
}

const roomsReady = apiRequest('/rooms')
  .then(data => {
    rooms = data.map((room, index) => ({ ...room, ...roomVisuals[index % roomVisuals.length] }));
    return rooms;
  })
  .catch(error => {
    console.error(error);
    toast('ไม่สามารถโหลดข้อมูลห้องจากเซิร์ฟเวอร์ได้');
    return rooms;
  });

function roomId(room) {
  return room._id || room.id;
}

function roomCapacity(room) {
  return room.capacity ?? room.cap;
}

function roomCard(room, list = false) {
  const visual = room.icon ? room : { ...room, ...roomVisuals[0] };
  const capacity = roomCapacity(room);
  if (list) {
    return `<article class="room-list-card"><div class="room-image ${visual.color || ''}">${visual.icon}</div><div class="card-body"><span class="tag">${room.type}</span><div class="room-title" style="margin-top:8px">${room.name}</div><p class="room-meta">${room.description || 'บรรยากาศพร้อมสำหรับการเรียนรู้และทำงาน'}</p><div class="room-bottom"><span class="capacity">👥 รองรับ ${capacity} คน</span><a class="btn btn-primary btn-small" href="booking.html?room=${roomId(room)}">จองห้อง</a></div></div></article>`;
  }
  return `<article class="room-card"><div class="room-image ${visual.color || ''}">${visual.icon}</div><div class="card-body"><div class="room-title">${room.name}</div><p class="room-meta">${room.type} · รองรับ ${capacity} คน</p><div class="room-bottom"><span class="capacity">พร้อมจองวันนี้</span><a class="btn btn-primary btn-small" href="booking.html?room=${roomId(room)}">จอง</a></div></div></article>`;
}

function toast(message) {
  let element = document.querySelector('.toast');
  if (!element) {
    element = document.createElement('div');
    element.className = 'toast';
    document.body.append(element);
  }
  element.textContent = message;
  element.classList.add('show');
  setTimeout(() => element.classList.remove('show'), 2800);
}

document.addEventListener('DOMContentLoaded', async () => {
  const featuredRooms = document.querySelector('#featuredRooms');
  if (!featuredRooms) return;
  await roomsReady;
  featuredRooms.innerHTML = rooms.slice(0, 3).map(room => roomCard(room)).join('');
});
