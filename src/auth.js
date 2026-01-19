// Kullanıcı yönetimi ve LocalStorage işlemleri

// Kullanıcı verilerini saklama
function saveUser(user) {
    const users = getUsers();
    const existingUserIndex = users.findIndex(u => u.username === user.username);
    
    if (existingUserIndex >= 0) {
        users[existingUserIndex] = user;
    } else {
        users.push(user);
    }
    
    localStorage.setItem('robotGameUsers', JSON.stringify(users));
}

// Tüm kullanıcıları alma
function getUsers() {
    const usersJson = localStorage.getItem('robotGameUsers');
    return usersJson ? JSON.parse(usersJson) : [];
}

// Kullanıcı bulma
function findUser(username) {
    const users = getUsers();
    return users.find(u => u.username === username);
}

// Giriş yapma (geçici: herhangi bir kullanıcı adı ile giriş yapılabilir)
function login(username, password) {
    // Kullanıcı adı boşsa hata ver
    if (!username || username.trim() === '') {
        return { success: false, message: 'Kullanıcı adı gerekli!' };
    }
    
    let user = findUser(username);
    
    // Kullanıcı yoksa otomatik oluştur
    if (!user) {
        user = {
            username: username.trim(),
            email: `${username.trim()}@game.com`,
            password: password || '123456', // Şifre yoksa varsayılan şifre
            avatar: '',
            joinDate: new Date().toISOString(),
            stats: {
                highScore: 0,
                gamesPlayed: 0,
                enemiesKilled: 0,
                bossesKilled: 0,
                playTime: 0,
                level: 1,
                totalXP: 0
            },
            achievements: [],
            gameHistory: []
        };
        
        // Kullanıcıyı kaydet
        saveUser(user);
    }
    
    // Giriş yapan kullanıcıyı kaydet (şifre kontrolü yok - geçici)
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    return { success: true, user: user };
}

// Kayıt olma
function register(userData) {
    const users = getUsers();
    
    // Kullanıcı adı kontrolü
    if (findUser(userData.username)) {
        return { success: false, message: 'Bu kullanıcı adı zaten kullanılıyor!' };
    }
    
    // Şifre kontrolü
    if (userData.password !== userData.passwordConfirm) {
        return { success: false, message: 'Şifreler eşleşmiyor!' };
    }
    
    if (userData.password.length < 4) {
        return { success: false, message: 'Şifre en az 4 karakter olmalı!' };
    }
    
    // Yeni kullanıcı oluştur
    const newUser = {
        username: userData.username,
        email: userData.email,
        password: userData.password,
        avatar: userData.avatar || '',
        joinDate: new Date().toISOString(),
        stats: {
            highScore: 0,
            gamesPlayed: 0,
            enemiesKilled: 0,
            bossesKilled: 0,
            playTime: 0, // dakika
            level: 1,
            totalXP: 0
        },
        achievements: [],
        gameHistory: []
    };
    
    saveUser(newUser);
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    
    return { success: true, user: newUser };
}

// Çıkış yapma
function logout() {
    localStorage.removeItem('currentUser');
}

// Giriş yapan kullanıcıyı alma
function getCurrentUser() {
    const userJson = localStorage.getItem('currentUser');
    return userJson ? JSON.parse(userJson) : null;
}

// Kullanıcı istatistiklerini güncelleme
function updateUserStats(score, enemiesKilled, playTime, bossesKilled = 0) {
    const user = getCurrentUser();
    if (!user) return;
    
    user.stats.gamesPlayed++;
    user.stats.enemiesKilled += enemiesKilled;
    user.stats.bossesKilled = (user.stats.bossesKilled || 0) + bossesKilled;
    user.stats.playTime += playTime;
    
    if (score > user.stats.highScore) {
        user.stats.highScore = score;
    }
    
    // Oyun geçmişini kaydet
    if (!user.gameHistory) {
        user.gameHistory = [];
    }
    
    user.gameHistory.push({
        date: new Date().toISOString(),
        score: score,
        enemiesKilled: enemiesKilled,
        bossesKilled: bossesKilled,
        playTime: playTime
    });
    
    // Son 50 oyunu sakla
    if (user.gameHistory.length > 50) {
        user.gameHistory = user.gameHistory.slice(-50);
    }
    
    saveUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
}

// Profil resmini güncelleme
function updateUserAvatar(avatarData) {
    const user = getCurrentUser();
    if (!user) return;
    
    user.avatar = avatarData;
    saveUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
}

// Resmi base64'e çevirme
function imageToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

export {
    login,
    register,
    logout,
    getCurrentUser,
    updateUserStats,
    updateUserAvatar,
    imageToBase64,
    getUsers,
    saveUser
};

