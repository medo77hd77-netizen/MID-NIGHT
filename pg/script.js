function openModal(sectionName) {
  alert('قسم ' + sectionName + ' جاهز للتخصيص وربط الروابط!');
}

document.getElementById('qrBtn').addEventListener('click', () => {
  alert('رابط السيرفر: https://discord.gg/zprzpcuzt');
});

document.getElementById('authBtn').addEventListener('click', () => {
  alert('نافذة تسجيل الدخول قيد التفعيل.');
});

document.getElementById('adminBtn').addEventListener('click', () => {
  const code = prompt('أدخل رمز الإدارة:');
  if (code) alert('تم إدخال الرمز.');
});
