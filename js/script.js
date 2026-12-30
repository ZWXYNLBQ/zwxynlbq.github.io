// 右侧工具按钮
document.getElementById('themeBtn')?.addEventListener('click', () => {
    alert('后续可在这里接入：切换主题颜色');
});

document.getElementById('langBtn')?.addEventListener('click', () => {
    alert('后续可在这里接入：切换语言');
});

// 全部页面：选项卡切换
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-tab');

        // 按钮高亮切换
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // 对应面板显示切换
        tabPanels.forEach(panel => {
            panel.classList.toggle('active', panel.id === targetId);
        });
    });
});