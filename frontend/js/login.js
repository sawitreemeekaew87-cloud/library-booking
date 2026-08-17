document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('form');
  if (!form) return;

  form.onsubmit = async event => {
    event.preventDefault();
    const isRegister = form.id === 'registerForm';
    const inputs = form.querySelectorAll('input');
    const payload = isRegister
      ? { name: inputs[0].value.trim(), email: inputs[1].value.trim(), password: inputs[2].value }
      : { email: inputs[0].value.trim(), password: inputs[1].value };

    try {
      const data = await apiRequest(`/auth/${isRegister ? 'register' : 'login'}`, { method: 'POST', body: JSON.stringify(payload) });
      localStorage.setItem('libraryToken', data.token);
      localStorage.setItem('libraryUser', JSON.stringify(data.user));
      toast(isRegister ? 'สมัครสมาชิกเรียบร้อยแล้ว' : 'เข้าสู่ระบบเรียบร้อยแล้ว');
      setTimeout(() => location.href = 'index.html', 650);
    } catch (error) {
      toast(error.message);
    }
  };
});
