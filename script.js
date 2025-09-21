// categories 配列を HTML から取得
const categories = Array.from(document.querySelectorAll('.category')).map(cat => ({
    element: cat,
    name: cat.dataset.name,
    budgetInput: cat.querySelector('.budget'),
    dateInput: cat.querySelector('.date'),
    expenseInput: cat.querySelector('.expense'),
    addBtn: cat.querySelector('.addBtn'),
    summary: cat.querySelector('.summary'),
    spent: 0,
    history: cat.querySelector('.history') || null // 履歴表示用
}));

// Chart.js 初期化（かわいいパステル＋丸棒＋アニメーション）
const ctx = document.getElementById('budgetChart').getContext('2d');
const budgetChart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: categories.map(c => c.name),
        datasets: [{
            label: '残金',
            data: categories.map(c => 0),
            backgroundColor: ['#FFB6C1','#FFDAB9','#87CEFA','#90EE90'],
            borderRadius: 10,
            borderSkipped: false
        }]
    },
    options: {
        responsive: true,
        animation: {
            duration: 800,
            easing: 'easeOutBounce'
        },
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: '#ffe4e1',
                titleColor: '#ff1493',
                bodyColor: '#333'
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: { color: '#ff69b4', font: { size: 14 } }
            },
            x: {
                ticks: { color: '#ff1493', font: { size: 14 } }
            }
        }
    }
});

// チャート更新関数
function updateChart() {
    budgetChart.data.datasets[0].data = categories.map(c => {
        const budget = parseInt(c.budgetInput.value) || 0;
        return budget - c.spent;
    });
    budgetChart.update();
}

// localStorage 保存
function saveData() {
    const data = categories.map(c => ({
        name: c.name,
        budget: c.budgetInput.value,
        spent: c.spent
    }));
    localStorage.setItem('kakeiboData', JSON.stringify(data));
}

// localStorage 読み込み
function loadData() {
    const data = JSON.parse(localStorage.getItem('kakeiboData')) || [];
    data.forEach(d => {
        const cat = categories.find(c => c.name === d.name);
        if (cat) {
            cat.budgetInput.value = d.budget;
            cat.spent = d.spent;
            const remaining = d.budget - d.spent;
            cat.summary.textContent = `使った: ${cat.spent}円 残金: ${remaining}円`;
        }
    });
    updateChart();
}

// 追加ボタンイベント
categories.forEach(c => {
    c.addBtn.addEventListener('click', () => {
        const amount = parseInt(c.expenseInput.value);
        if (!isNaN(amount)) {
            c.spent += amount;
            const budget = parseInt(c.budgetInput.value) || 0;
            c.summary.textContent = `使った: ${c.spent}円 残金: ${budget - c.spent}円`;

            // 支出履歴表示（あれば）
            if (c.history) {
                const li = document.createElement('li');
                li.textContent = `${c.dateInput.value}: ${amount}円`;
                c.history.appendChild(li);
            }

            c.expenseInput.value = '';
            updateChart();
            saveData();
        } else {
            alert('支出金額を数字で入力してください');
        }
    });
});

// ページ読み込み時に localStorage からデータ復元
window.addEventListener('DOMContentLoaded', loadData);
