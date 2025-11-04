document.addEventListener('DOMContentLoaded', () => {
  const settingsButton = document.getElementById('settings-button');
  const captureButton = document.getElementById('capture-button');
  const directionsButton = document.getElementById('directions-button');

  const comingSoonModal = document.getElementById('coming-soon-modal');
  const closeComingSoon = document.getElementById('close-coming-soon');

  const feedbackButton = document.getElementById('feedback-button');
  const feedbackModal = document.getElementById('feedback-modal');
  const closeFeedback = document.getElementById('close-feedback');

  function showModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add('show');
    modalEl.setAttribute('aria-hidden', 'false');
  }

  function hideModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('show');
    modalEl.setAttribute('aria-hidden', 'true');
  }

  function showComingSoon() {
    showModal(comingSoonModal);
  }

  // 버튼 클릭 시 목업 모달 표시
  settingsButton?.addEventListener('click', showComingSoon);
  captureButton?.addEventListener('click', showComingSoon);
  directionsButton?.addEventListener('click', showComingSoon);

  // 사전 신청(관심 수집) 모달
  feedbackButton?.addEventListener('click', () => showModal(feedbackModal));

  // 닫기 버튼 및 오버레이 클릭으로 모달 닫기
  closeComingSoon?.addEventListener('click', () => hideModal(comingSoonModal));
  comingSoonModal?.addEventListener('click', (e) => { if (e.target === comingSoonModal) hideModal(comingSoonModal); });

  closeFeedback?.addEventListener('click', () => hideModal(feedbackModal));
  feedbackModal?.addEventListener('click', (e) => { if (e.target === feedbackModal) hideModal(feedbackModal); });

  // 상태 텍스트 업데이트 (정적 안내)
  const statusDiv = document.getElementById('status');
  if (statusDiv) {
    statusDiv.textContent = '🔍 데모 모드: UI 미리보기 (카메라 비활성화)';
  }
});



