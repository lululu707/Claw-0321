// 收入类别
const incomeCategories = ['工资', '奖金', '赠礼', '理财', '投资', '其他'];

// 支出类别
const expenseCategories = ['娱乐', '食物', '衣物', '生活', '交通', '医疗', '教育', '其他'];

// 励志语录
const motivationQuotes = [
    '💰 理财的第一步是记账，记账的第一步是现在开始！',
    '✨ 今天的一笔小账，就是明天财富的基石。',
    '📊 掌控金钱，从记录每一分钱的去向开始。',
    '💎 不要让钱包里的秘密，成为你永远的遗憾。',
    '🌟 理财不是省钱，而是让每一分钱都有价值。',
    '💖 记账不是为了限制自己，而是为了更好的生活。',
    '🎯 积少成多，聚沙成塔，财富源于坚持。',
    '🌈 每一次记录，都是对未来的投资。',
    '🚀 规划支出，就是规划人生的未来。',
    '💪 懂理财的人，永远不为钱发愁。',
    '✏️ 理性消费，从容生活，从记账开始。',
    '🌸 记账是一种自律，自律是一种自由。',
    '💼 把消费变成投资，让时间为你创造财富。',
    '🌺 小账记清楚，大财自然来。',
    '🏆 财务自由的第一步，是了解自己的财务状况。',
    '⏰ 今天的节制，明天的自由。',
    '📝 记账不仅仅是数字，更是生活的智慧。',
    '🌻 让每一笔支出都物有所值，让每一天都充满希望。',
    '💵 财富不是赚来的，而是省下来并管理好的。',
    '🌟 优秀的理财习惯，从今天开始培养。',
    '🎈 省钱不是抠门，而是为了让生活更有质量。',
    '🌙 合理规划，让每一分钱都花在刀刃上。',
    '💫 坚持记账，让梦想不再遥不可及。',
    '🌿 学会理财，让金钱成为你的朋友，而不是负担。',
    '🎀 细致记账，用心生活，幸福就会不期而遇。',
    '🌊 今天的每一笔记录，都在书写明天的财富故事。',
    '🌹 善待金钱，它会回报你更好的生活。',
    '🎨 用记账绘出美好生活的蓝图。',
    '🌾 只有清楚钱的去向，才能掌握钱的方向。',
    '🌟 记账让你更懂生活，生活更懂你。'
];

// 当前登录用户
let currentUser = null;

// 当前统计周期
let currentPeriod = 'week';

// 初始化应用
function initApp() {
    // 设置默认日期为今天
    document.getElementById('recordDate').valueAsDate = new Date();
    
    // 初始化类别选择
    updateCategoryOptions('recordType', 'recordCategory');
    updateCategoryOptions('editType', 'editCategory');
    
    // 随机显示励志语录
    showRandomQuote();
    
    // 绑定事件
    bindEvents();
    
    // 检查是否有已登录用户
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showMainPage();
    }
}

// 显示随机励志语录
function showRandomQuote() {
    const quoteElement = document.getElementById('motivationQuote');
    const randomIndex = Math.floor(Math.random() * motivationQuotes.length);
    quoteElement.textContent = motivationQuotes[randomIndex];
}

// 更新类别选项
function updateCategoryOptions(typeSelectId, categorySelectId) {
    const typeSelect = document.getElementById(typeSelectId);
    const categorySelect = document.getElementById(categorySelectId);
    
    typeSelect.addEventListener('change', function() {
        const type = this.value;
        const categories = type === 'income' ? incomeCategories : expenseCategories;
        
        categorySelect.innerHTML = categories.map(cat => 
            `<option value="${cat}">${cat}</option>`
        ).join('');
    });
    
    // 初始化默认类别
    const initialType = typeSelect.value;
    const initialCategories = initialType === 'income' ? incomeCategories : expenseCategories;
    categorySelect.innerHTML = initialCategories.map(cat => 
        `<option value="${cat}">${cat}</option>`
    ).join('');
}

// 绑定事件
function bindEvents() {
    // 刷新励志语录
    document.getElementById('refreshQuote')?.addEventListener('click', showRandomQuote);
    
    // 标签切换
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const tab = this.dataset.tab;
            document.getElementById('loginForm').classList.toggle('hidden', tab !== 'login');
            document.getElementById('registerForm').classList.toggle('hidden', tab !== 'register');
        });
    });
    
    // 登录
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    
    // 注册
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    
    // 退出登录
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    
    // 添加记录
    document.getElementById('recordForm').addEventListener('submit', handleAddRecord);
    
    // 统计周期切换
    document.querySelectorAll('.stats-tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.stats-tab-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentPeriod = this.dataset.period;
            updateStats();
        });
    });
    
    // 记录筛选
    document.getElementById('filterBtn').addEventListener('click', renderRecords);
    document.getElementById('resetFilterBtn').addEventListener('click', resetFilter);
    
    // 模态框
    document.querySelector('.close-btn').addEventListener('click', closeEditModal);
    document.querySelector('.cancel-btn').addEventListener('click', closeEditModal);
    document.getElementById('editForm').addEventListener('submit', handleEditRecord);
}

// 登录处理
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    
    if (!users[username]) {
        alert('用户不存在，请先注册');
        return;
    }
    
    if (users[username].password !== password) {
        alert('密码错误');
        return;
    }
    
    currentUser = { username };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    showMainPage();
    alert('登录成功！');
}

// 注册处理
function handleRegister(e) {
    e.preventDefault();
    
    const username = document.getElementById('registerUsername').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        alert('两次密码不一致');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    
    if (users[username]) {
        alert('用户名已存在');
        return;
    }
    
    users[username] = {
        password: password,
        createdAt: new Date().toISOString()
    };
    
    localStorage.setItem('users', JSON.stringify(users));
    
    // 初始化用户数据
    localStorage.setItem(`records_${username}`, JSON.stringify([]));
    
    alert('注册成功！请登录');
    
    // 切换到登录标签
    document.querySelector('[data-tab="login"]').click();
    document.getElementById('registerForm').reset();
}

// 退出登录
function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    showAuthPage();
}

// 显示主页面
function showMainPage() {
    document.getElementById('authPage').classList.add('hidden');
    document.getElementById('mainPage').classList.remove('hidden');
    document.getElementById('welcomeUser').textContent = `欢迎，${currentUser.username}`;
    
    loadRecords();
    updateStats();
}

// 显示登录页面
function showAuthPage() {
    document.getElementById('authPage').classList.remove('hidden');
    document.getElementById('mainPage').classList.add('hidden');
}

// 添加记录
function handleAddRecord(e) {
    e.preventDefault();
    
    const type = document.getElementById('recordType').value;
    const category = document.getElementById('recordCategory').value;
    const amount = parseFloat(document.getElementById('recordAmount').value);
    const date = document.getElementById('recordDate').value;
    const note = document.getElementById('recordNote').value;
    
    const records = getRecords();
    
    const newRecord = {
        id: Date.now().toString(),
        type,
        category,
        amount,
        date,
        note,
        createdAt: new Date().toISOString()
    };
    
    records.push(newRecord);
    saveRecords(records);
    
    document.getElementById('recordForm').reset();
    document.getElementById('recordDate').valueAsDate = new Date();
    updateCategoryOptions('recordType', 'recordCategory');
    
    loadRecords();
    updateStats();
    
    alert('记录添加成功！');
}

// 获取记录
function getRecords() {
    if (!currentUser) return [];
    return JSON.parse(localStorage.getItem(`records_${currentUser.username}`) || '[]');
}

// 保存记录
function saveRecords(records) {
    if (!currentUser) return;
    localStorage.setItem(`records_${currentUser.username}`, JSON.stringify(records));
}

// 加载记录
function loadRecords() {
    renderRecords();
}

// 渲染记录列表
function renderRecords() {
    const records = getRecords();
    const startDate = document.getElementById('filterStartDate').value;
    const endDate = document.getElementById('filterEndDate').value;
    const typeFilter = document.getElementById('filterType').value;
    
    let filteredRecords = records.filter(record => {
        if (startDate && record.date < startDate) return false;
        if (endDate && record.date > endDate) return false;
        if (typeFilter !== 'all' && record.type !== typeFilter) return false;
        return true;
    });
    
    // 按日期降序排序
    filteredRecords.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    const recordsList = document.getElementById('recordsList');
    
    if (filteredRecords.length === 0) {
        recordsList.innerHTML = '<div class="no-records">暂无记录</div>';
        return;
    }
    
    recordsList.innerHTML = filteredRecords.map(record => `
        <div class="record-item" data-id="${record.id}">
            <div class="record-info">
                <div class="record-type ${record.type}">${record.type === 'income' ? '收入' : '支出'}</div>
                <div class="record-details">
                    <div class="record-category">${record.category}</div>
                    <div class="record-date">${formatDate(record.date)}</div>
                    ${record.note ? `<div class="record-note">${record.note}</div>` : ''}
                </div>
            </div>
            <div class="record-amount ${record.type}">
                ${record.type === 'income' ? '+' : '-'}¥${record.amount.toFixed(2)}
            </div>
            <div class="record-actions">
                <button class="edit-btn" data-id="${record.id}">编辑</button>
                <button class="delete-btn" data-id="${record.id}">删除</button>
            </div>
        </div>
    `).join('');
    
    // 绑定编辑和删除事件
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', openEditModal);
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', handleDeleteRecord);
    });
}

// 重置筛选
function resetFilter() {
    document.getElementById('filterStartDate').value = '';
    document.getElementById('filterEndDate').value = '';
    document.getElementById('filterType').value = 'all';
    renderRecords();
}

// 打开编辑模态框
function openEditModal(e) {
    const recordId = e.target.dataset.id;
    const records = getRecords();
    const record = records.find(r => r.id === recordId);
    
    if (!record) return;
    
    document.getElementById('editRecordId').value = record.id;
    document.getElementById('editType').value = record.type;
    updateCategoryOptions('editType', 'editCategory');
    document.getElementById('editCategory').value = record.category;
    document.getElementById('editAmount').value = record.amount;
    document.getElementById('editDate').value = record.date;
    document.getElementById('editNote').value = record.note || '';
    
    document.getElementById('editModal').classList.remove('hidden');
}

// 关闭编辑模态框
function closeEditModal() {
    document.getElementById('editModal').classList.add('hidden');
    document.getElementById('editForm').reset();
}

// 编辑记录
function handleEditRecord(e) {
    e.preventDefault();
    
    const recordId = document.getElementById('editRecordId').value;
    const type = document.getElementById('editType').value;
    const category = document.getElementById('editCategory').value;
    const amount = parseFloat(document.getElementById('editAmount').value);
    const date = document.getElementById('editDate').value;
    const note = document.getElementById('editNote').value;
    
    const records = getRecords();
    const recordIndex = records.findIndex(r => r.id === recordId);
    
    if (recordIndex === -1) return;
    
    records[recordIndex] = {
        ...records[recordIndex],
        type,
        category,
        amount,
        date,
        note
    };
    
    saveRecords(records);
    closeEditModal();
    loadRecords();
    updateStats();
    
    alert('记录更新成功！');
}

// 删除记录
function handleDeleteRecord(e) {
    if (!confirm('确定要删除这条记录吗？')) return;
    
    const recordId = e.target.dataset.id;
    const records = getRecords();
    const filteredRecords = records.filter(r => r.id !== recordId);
    
    saveRecords(filteredRecords);
    loadRecords();
    updateStats();
    
    alert('记录删除成功！');
}

// 更新统计
function updateStats() {
    const records = getRecords();
    const { startDate, endDate } = getDateRange(currentPeriod);
    
    const filteredRecords = records.filter(record => {
        return record.date >= startDate && record.date <= endDate;
    });
    
    const totalIncome = filteredRecords
        .filter(r => r.type === 'income')
        .reduce((sum, r) => sum + r.amount, 0);
    
    const totalExpense = filteredRecords
        .filter(r => r.type === 'expense')
        .reduce((sum, r) => sum + r.amount, 0);
    
    const totalBalance = totalIncome - totalExpense;
    
    document.getElementById('totalIncome').textContent = `¥${totalIncome.toFixed(2)}`;
    document.getElementById('totalExpense').textContent = `¥${totalExpense.toFixed(2)}`;
    document.getElementById('totalBalance').textContent = `¥${totalBalance.toFixed(2)}`;
    
    // 更新类别统计
    updateCategoryCharts(filteredRecords);
}

// 获取日期范围
function getDateRange(period) {
    const now = new Date();
    let startDate, endDate;
    
    switch (period) {
        case 'week':
            const dayOfWeek = now.getDay();
            const diff = now.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
            startDate = new Date(now.setDate(diff));
            endDate = new Date(now.setDate(startDate.getDate() + 6));
            break;
            
        case 'month':
            startDate = new Date(now.getFullYear(), now.getMonth(), 1);
            endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
            break;
            
        case 'quarter':
            const quarter = Math.floor(now.getMonth() / 3);
            startDate = new Date(now.getFullYear(), quarter * 3, 1);
            endDate = new Date(now.getFullYear(), quarter * 3 + 3, 0);
            break;
            
        default:
            startDate = now;
            endDate = now;
    }
    
    return {
        startDate: startDate.toISOString().split('T')[0],
        endDate: endDate.toISOString().split('T')[0]
    };
}

// 更新类别图表
function updateCategoryCharts(records) {
    const incomeRecords = records.filter(r => r.type === 'income');
    const expenseRecords = records.filter(r => r.type === 'expense');
    
    const incomeByCategory = {};
    const expenseByCategory = {};
    
    incomeRecords.forEach(r => {
        incomeByCategory[r.category] = (incomeByCategory[r.category] || 0) + r.amount;
    });
    
    expenseRecords.forEach(r => {
        expenseByCategory[r.category] = (expenseByCategory[r.category] || 0) + r.amount;
    });
    
    renderChart('incomeChart', incomeByCategory, 'income');
    renderChart('expenseChart', expenseByCategory, 'expense');
}

// 渲染图表
function renderChart(containerId, data, type) {
    const container = document.getElementById(containerId);
    const entries = Object.entries(data).sort((a, b) => b[1] - a[1]);
    
    if (entries.length === 0) {
        container.innerHTML = '<div class="no-data">暂无数据</div>';
        return;
    }
    
    const total = entries.reduce((sum, [_, amount]) => sum + amount, 0);
    
    container.innerHTML = entries.map(([category, amount]) => {
        const percentage = ((amount / total) * 100).toFixed(1);
        return `
            <div class="chart-item">
                <div class="chart-label">${category}</div>
                <div class="chart-bar-container">
                    <div class="chart-bar ${type}" style="width: ${percentage}%"></div>
                </div>
                <div class="chart-value">¥${amount.toFixed(2)} (${percentage}%)</div>
            </div>
        `;
    }).join('');
}

// 格式化日期
function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', initApp);
