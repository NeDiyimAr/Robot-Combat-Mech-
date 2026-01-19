// Sayfa yüklendiğinde çalış
document.addEventListener('DOMContentLoaded', async function() {
    await initAuth();
});

// Auth modülünü import et
import { login, register, logout, getCurrentUser, updateUserStats, updateUserAvatar, imageToBase64, getUsers, saveUser } from './auth.js';

// Auth sistemi başlatma
async function initAuth() {
    const loginScreen = document.getElementById('loginScreen');
    const menuScreen = document.getElementById('menuScreen');
    const currentUser = getCurrentUser();
    
    // Eğer kullanıcı giriş yapmışsa menüyü göster
    if (currentUser) {
        loginScreen.classList.add('hidden');
        menuScreen.classList.remove('hidden');
        loadUserInfo();
        initMenu();
    } else {
        // Login ekranını göster
        setupAuthForms();
    }
}

// Auth formlarını ayarla
function setupAuthForms() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const authError = document.getElementById('authError');
    const profileImageInput = document.getElementById('profileImage');
    const imagePreview = document.getElementById('imagePreview');
    
    // Form geçişleri
    showRegister?.addEventListener('click', (e) => {
        e.preventDefault();
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
        authError.classList.add('hidden');
    });
    
    showLogin?.addEventListener('click', (e) => {
        e.preventDefault();
        registerForm.classList.add('hidden');
        loginForm.classList.remove('hidden');
        authError.classList.add('hidden');
    });
    
    // Resim önizleme
    profileImageInput?.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (file) {
            try {
                const base64 = await imageToBase64(file);
                imagePreview.src = base64;
                imagePreview.classList.remove('hidden');
            } catch (error) {
                console.error('Resim yükleme hatası:', error);
            }
        }
    });
    
    // Giriş yapma
    loginBtn?.addEventListener('click', () => {
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;
        
        if (!username || !password) {
            showError('Lütfen tüm alanları doldurun!');
            return;
        }
        
        const result = login(username, password);
        
        if (result.success) {
            document.getElementById('loginScreen').classList.add('hidden');
            document.getElementById('menuScreen').classList.remove('hidden');
            loadUserInfo();
            initMenu();
        } else {
            showError(result.message);
        }
    });
    
    // Kayıt olma
    registerBtn?.addEventListener('click', async () => {
        const username = document.getElementById('registerUsername').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const passwordConfirm = document.getElementById('registerPasswordConfirm').value;
        const profileImageFile = profileImageInput?.files[0];
        
        if (!username || !email || !password || !passwordConfirm) {
            showError('Lütfen tüm alanları doldurun!');
            return;
        }
        
        let avatar = '';
        if (profileImageFile) {
            try {
                avatar = await imageToBase64(profileImageFile);
            } catch (error) {
                console.error('Resim yükleme hatası:', error);
            }
        }
        
        const result = register({
            username,
            email,
            password,
            passwordConfirm,
            avatar
        });
        
        if (result.success) {
            document.getElementById('loginScreen').classList.add('hidden');
            document.getElementById('menuScreen').classList.remove('hidden');
            loadUserInfo();
            initMenu();
        } else {
            showError(result.message);
        }
    });
    
    function showError(message) {
        authError.textContent = message;
        authError.classList.remove('hidden');
    }
}

// Kullanıcı bilgilerini yükle
function loadUserInfo() {
    const user = getCurrentUser();
    if (!user) return;
    
    // Avatar
    const userAvatar = document.getElementById('userAvatar');
    const profileImageDisplay = document.getElementById('profileImageDisplay');
    if (userAvatar && user.avatar) {
        userAvatar.src = user.avatar;
    }
    if (profileImageDisplay && user.avatar) {
        profileImageDisplay.src = user.avatar;
    }
    
    // Kullanıcı adı
    const userName = document.getElementById('userName');
    const profileUsername = document.getElementById('profileUsername');
    if (userName) userName.textContent = user.username;
    if (profileUsername) profileUsername.textContent = user.username;
    
    // E-posta
    const profileEmail = document.getElementById('profileEmail');
    if (profileEmail) profileEmail.textContent = user.email;
    
    // İstatistikler
    const userHighScore = document.getElementById('userHighScore');
    const profileHighScore = document.getElementById('profileHighScore');
    if (userHighScore) userHighScore.textContent = user.stats.highScore;
    if (profileHighScore) profileHighScore.textContent = user.stats.highScore;
    
    const userGamesPlayed = document.getElementById('userGamesPlayed');
    const profileGamesPlayed = document.getElementById('profileGamesPlayed');
    if (userGamesPlayed) userGamesPlayed.textContent = user.stats.gamesPlayed;
    if (profileGamesPlayed) profileGamesPlayed.textContent = user.stats.gamesPlayed;
    
    const profileEnemiesKilled = document.getElementById('profileEnemiesKilled');
    if (profileEnemiesKilled) profileEnemiesKilled.textContent = user.stats.enemiesKilled;
    
    const profilePlayTime = document.getElementById('profilePlayTime');
    if (profilePlayTime) profilePlayTime.textContent = Math.floor(user.stats.playTime);
    
    // Kayıt tarihi
    const profileJoinDate = document.getElementById('profileJoinDate');
    if (profileJoinDate && user.joinDate) {
        const date = new Date(user.joinDate);
        profileJoinDate.textContent = date.toLocaleDateString('tr-TR');
    }
}

// Menü sistemi
function initMenu() {
    const menuScreen = document.getElementById('menuScreen');
    const gameScreen = document.getElementById('gameScreen');
    const profileScreen = document.getElementById('profileScreen');
    const startBtn = document.getElementById('startBtn');
    const instructionsBtn = document.getElementById('instructionsBtn');
    const profileBtn = document.getElementById('profileBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const backToMenuBtn = document.getElementById('backToMenuBtn');
    const changeImageBtn = document.getElementById('changeImageBtn');
    const changeImageInput = document.getElementById('changeImageInput');
    const instructions = document.getElementById('instructions');
    
    startBtn?.addEventListener('click', () => {
        menuScreen.classList.add('hidden');
        gameScreen.classList.remove('hidden');
        initGame();
    });
    
    instructionsBtn?.addEventListener('click', () => {
        instructions.classList.toggle('hidden');
    });
    
    profileBtn?.addEventListener('click', () => {
        menuScreen.classList.add('hidden');
        profileScreen.classList.remove('hidden');
        loadUserInfo();
    });
    
    logoutBtn?.addEventListener('click', () => {
        logout();
        location.reload();
    });
    
    backToMenuBtn?.addEventListener('click', () => {
        profileScreen.classList.add('hidden');
        menuScreen.classList.remove('hidden');
    });
    
    changeImageBtn?.addEventListener('click', () => {
        changeImageInput?.click();
    });
    
    changeImageInput?.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (file) {
            try {
                const base64 = await imageToBase64(file);
                updateUserAvatar(base64);
                loadUserInfo();
                alert('Profil resmi güncellendi!');
            } catch (error) {
                console.error('Resim yükleme hatası:', error);
                alert('Resim yüklenirken hata oluştu!');
            }
        }
    });
}

// Ses sistemi (Web Audio API ile basit sesler)
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playSound(frequency, duration, type = 'sine') {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = type;
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

function playShootSound() {
    playSound(800, 0.1, 'square');
}

function playExplosionSound() {
    playSound(100, 0.3, 'sawtooth');
}

function playJumpSound() {
    playSound(400, 0.1, 'sine');
}

function playEnemyHitSound() {
    playSound(300, 0.15, 'square');
}

function initGame() {
    const canvas = document.getElementById('gameCanvas');
    if (!canvas) {
        console.error('Canvas bulunamadı!');
        return;
    }
    
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        console.error('Canvas context alınamadı!');
        return;
    }

    // Canvas boyutunu ayarla
    canvas.width = 800;
    canvas.height = 600;

    // Oyun değişkenleri
    const robot = {
        x: 100,
        y: 400,
        width: 60,
        height: 80,
        speed: 5,
        baseSpeed: 5,
        jumpPower: 15,
        baseJumpPower: 15,
        velocityY: 0,
        onGround: false,
        color: '#4A4A4A', // Endüstriyel gri
        direction: 1, // 1 = sağa, -1 = sola
        shooting: false,
        shootCooldown: 0,
        baseShootCooldown: 20
    };
    
    // Karakter özelliklerini uygula
    function applyCharacterStats() {
        if (selectedCharacter === 'fast') {
            robot.speed = robot.baseSpeed * 1.5;
            robot.jumpPower = robot.baseJumpPower * 1.2;
            robot.shootCooldown = robot.baseShootCooldown * 1.2; // Daha yavaş ateş
        } else if (selectedCharacter === 'heavy') {
            robot.speed = robot.baseSpeed * 0.7;
            robot.jumpPower = robot.baseJumpPower * 0.8;
            robot.shootCooldown = robot.baseShootCooldown * 0.8; // Daha hızlı ateş
        } else {
            robot.speed = robot.baseSpeed;
            robot.jumpPower = robot.baseJumpPower;
            robot.shootCooldown = robot.baseShootCooldown;
        }
    }

    const ground = {
        y: 500,
        height: 100
    };

    const bullets = [];
    const enemyBullets = [];
    const particles = [];
    const explosions = [];
    const enemies = [];
    const bosses = [];
    const powerUps = [];
    const abilities = [];
    let score = 0;
    let health = 100;
    let maxHealth = 100;
    let keys = {};
    let cameraX = 0; // Harita scroll için
    let worldWidth = 5000; // Dünya genişliği
    let nextEnemySpawnX = 500; // İlk düşman 500 piksel sonra
    let nextBossSpawnX = 2000; // İlk boss 2000 piksel sonra
    let gameOver = false;
    let gamePaused = false;
    let screenShake = 0;
    
    // Oyun istatistikleri
    let gameStats = {
        enemiesKilled: 0,
        bossesKilled: 0,
        bulletsFired: 0,
        bulletsHit: 0,
        playTime: 0, // saniye
        startTime: Date.now(),
        level: 1,
        xp: 0,
        xpToNextLevel: 100
    };
    
    // Seçilen karakter ve harita
    let selectedCharacter = localStorage.getItem('selectedCharacter') || 'default';
    let selectedMap = localStorage.getItem('selectedMap') || 'battlefield';
    
    // Seçilen silah türü
    let selectedWeapon = localStorage.getItem('selectedWeapon') || 'bullet';
    
    // Oyun başlangıcında istatistikleri sıfırla
    gameStats = {
        enemiesKilled: 0,
        bossesKilled: 0,
        bulletsFired: 0,
        bulletsHit: 0,
        playTime: 0,
        startTime: Date.now(),
        level: 1,
        xp: 0,
        xpToNextLevel: 100
    };
    
    // Özel yetenekler
    let abilityCooldowns = {
        shield: 0,
        rapidFire: 0,
        megaBomb: 0
    };
    let activeShield = false;
    let rapidFireActive = false;

    // Buton referansları
    const btnLeft = document.getElementById('btnLeft');
    const btnRight = document.getElementById('btnRight');
    const btnJump = document.getElementById('btnJump');
    const btnShoot = document.getElementById('btnShoot');
    const pauseBtn = document.getElementById('pauseBtn');
    const menuBtn = document.getElementById('menuBtn');
    const menuBtn2 = document.getElementById('menuBtn2');
    const menuBtn3 = document.getElementById('menuBtn3');
    const resumeBtn = document.getElementById('resumeBtn');
    const restartBtn = document.getElementById('restartBtn');
    
    if (!btnLeft || !btnRight || !btnJump || !btnShoot) {
        console.error('Butonlar bulunamadı!');
        return;
    }
    
    // Menü butonları
    if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
            gamePaused = !gamePaused;
            const pauseScreen = document.getElementById('pauseScreen');
            if (pauseScreen) {
                pauseScreen.classList.toggle('hidden');
            }
        });
    }
    
    if (resumeBtn) {
        resumeBtn.addEventListener('click', () => {
            gamePaused = false;
            const pauseScreen = document.getElementById('pauseScreen');
            if (pauseScreen) {
                pauseScreen.classList.add('hidden');
            }
        });
    }
    
    // Oyunu kaydet
    const saveGameBtn = document.getElementById('saveGameBtn');
    if (saveGameBtn) {
        saveGameBtn.addEventListener('click', () => {
            saveGameState();
            alert('Oyun kaydedildi!');
        });
    }
    
    // Kaydedilmiş oyunu yükle
    const loadGameBtn = document.getElementById('loadGameBtn');
    if (loadGameBtn) {
        loadGameBtn.addEventListener('click', () => {
            if (loadGameState()) {
                gamePaused = false;
                const pauseScreen = document.getElementById('pauseScreen');
                if (pauseScreen) {
                    pauseScreen.classList.add('hidden');
                }
                alert('Oyun yüklendi!');
            } else {
                alert('Kaydedilmiş oyun bulunamadı!');
            }
        });
    }
    
    const goToMenu = () => {
        location.reload();
    };
    
    if (menuBtn) menuBtn.addEventListener('click', goToMenu);
    if (menuBtn2) menuBtn2.addEventListener('click', goToMenu);
    if (menuBtn3) menuBtn3.addEventListener('click', goToMenu);
    
    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            location.reload();
        });
    }

    // Buton event listener'ları
    btnLeft.addEventListener('mousedown', () => { keys.left = true; });
    btnLeft.addEventListener('mouseup', () => { keys.left = false; });
    btnLeft.addEventListener('mouseleave', () => { keys.left = false; });

    btnRight.addEventListener('mousedown', () => { keys.right = true; });
    btnRight.addEventListener('mouseup', () => { keys.right = false; });
    btnRight.addEventListener('mouseleave', () => { keys.right = false; });

    btnJump.addEventListener('mousedown', () => {
        if (robot.onGround && !gamePaused) {
            robot.velocityY = -robot.jumpPower;
            robot.onGround = false;
            playJumpSound();
        }
    });

    btnShoot.addEventListener('mousedown', () => {
        if (robot.shootCooldown <= 0 && !gamePaused) {
            shoot();
            robot.shootCooldown = 20;
            playShootSound();
        }
    });

    // Klavye desteği (opsiyonel)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
            gamePaused = !gamePaused;
            const pauseScreen = document.getElementById('pauseScreen');
            if (pauseScreen) {
                pauseScreen.classList.toggle('hidden');
            }
            return;
        }
        
        if (gamePaused || gameOver) return;
        
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = true;
        if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = true;
        if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
            if (robot.onGround) {
                robot.velocityY = -robot.jumpPower;
                robot.onGround = false;
                playJumpSound();
            }
        }
        if (e.key === 'Enter' || e.key === 'f' || e.key === 'F') {
            if (robot.shootCooldown <= 0) {
                shoot();
                robot.shootCooldown = 20;
                playShootSound();
            }
        }
    });

    document.addEventListener('keyup', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
        if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
    });

    // Ateş etme fonksiyonu
    function shoot() {
        const bulletX = robot.x + (robot.width / 2) + cameraX; // Dünya koordinatı
        const bulletY = robot.y + (robot.height / 2);
        bullets.push({
            x: bulletX,
            y: bulletY,
            vx: robot.direction * 10,
            vy: 0,
            radius: 5,
            color: '#FFD700'
        });
        
        // İstatistik
        gameStats.bulletsFired++;
        
        // Parçacık efekti
        for (let i = 0; i < 5; i++) {
            particles.push({
                x: bulletX,
                y: bulletY,
                vx: (Math.random() - 0.5) * 4,
                vy: (Math.random() - 0.5) * 4,
                life: 30,
                color: '#FF6B6B'
            });
        }
    }
    
    // Karakter seçim ekranını ayarla
    function setupSelectionScreen() {
        const characterCards = document.querySelectorAll('.character-card');
        const mapCards = document.querySelectorAll('.map-card');
        
        // Karakter seçimi
        characterCards.forEach(card => {
            card.addEventListener('click', () => {
                characterCards.forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                selectedCharacter = card.dataset.character;
                localStorage.setItem('selectedCharacter', selectedCharacter);
            });
        });
        
        // Harita seçimi
        mapCards.forEach(card => {
            card.addEventListener('click', () => {
                mapCards.forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                selectedMap = card.dataset.map;
                localStorage.setItem('selectedMap', selectedMap);
            });
        });
        
        // Önceki seçimleri yükle
        const savedCharacter = localStorage.getItem('selectedCharacter');
        const savedMap = localStorage.getItem('selectedMap');
        
        if (savedCharacter) {
            const charCard = document.querySelector(`[data-character="${savedCharacter}"]`);
            if (charCard) charCard.classList.add('selected');
        }
        
        if (savedMap) {
            const mapCard = document.querySelector(`[data-map="${savedMap}"]`);
            if (mapCard) mapCard.classList.add('selected');
        }
    }

    // Robot çizimi - 4 bacaklı örümcek mech, yan profil (iyileştirilmiş grafikler)
    function drawRobot() {
        if (gameOver) return; // Ölüyse çizme
        
        ctx.save();
        ctx.translate(robot.x + robot.width / 2, robot.y + robot.height / 2);
        ctx.scale(robot.direction, 1);
        
        const centerX = 0;
        const centerY = 0;
        
        // Gölge
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.ellipse(0, centerY + 50, 35, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Ana gövde - yıpranmış endüstriyel koyu gri zırh
        const torsoGradient = ctx.createLinearGradient(centerX - 30, centerY - 30, centerX + 30, centerY + 25);
        torsoGradient.addColorStop(0, '#2A2A2A'); // Koyu gri
        torsoGradient.addColorStop(0.5, '#1F1F1F'); // Daha koyu
        torsoGradient.addColorStop(1, '#151515'); // En koyu
        ctx.fillStyle = torsoGradient;
        ctx.beginPath();
        ctx.moveTo(centerX - 25, centerY - 30);
        ctx.lineTo(centerX + 25, centerY - 30);
        ctx.lineTo(centerX + 30, centerY + 10);
        ctx.lineTo(centerX + 20, centerY + 25);
        ctx.lineTo(centerX - 20, centerY + 25);
        ctx.lineTo(centerX - 30, centerY + 10);
        ctx.closePath();
        ctx.fill();
        
        // Yıpranmış zırh detayları (çizikler, hasar)
        ctx.strokeStyle = '#0A0A0A';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Zırh plakaları - yıpranmış görünüm
        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        ctx.fillRect(centerX - 20, centerY - 25, 40, 5);
        ctx.fillRect(centerX - 15, centerY - 5, 30, 3);
        ctx.fillRect(centerX - 15, centerY + 8, 30, 3);
        
        // Çizikler ve hasar izleri
        ctx.strokeStyle = '#0F0F0F';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(centerX - 15, centerY - 20);
        ctx.lineTo(centerX - 10, centerY - 15);
        ctx.moveTo(centerX + 10, centerY - 18);
        ctx.lineTo(centerX + 15, centerY - 13);
        ctx.moveTo(centerX - 5, centerY + 5);
        ctx.lineTo(centerX + 5, centerY + 10);
        ctx.stroke();
        
        // Merkezi sensör gözü (kırmızı ışık) - göğüste
        const sensorGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 14);
        sensorGradient.addColorStop(0, '#FFFFFF');
        sensorGradient.addColorStop(0.2, '#FF0000');
        sensorGradient.addColorStop(0.5, '#CC0000');
        sensorGradient.addColorStop(1, '#660000');
        ctx.fillStyle = sensorGradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, 14, 0, Math.PI * 2);
        ctx.fill();
        
        // Sensör parıltısı
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.beginPath();
        ctx.arc(centerX - 3, centerY - 3, 4, 0, Math.PI * 2);
        ctx.fill();
        
        // Sensör dış halka
        ctx.strokeStyle = '#FF0000';
        ctx.lineWidth = 2;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#FF0000';
        ctx.beginPath();
        ctx.arc(centerX, centerY, 16, 0, Math.PI * 2);
        ctx.stroke();
        ctx.shadowBlur = 0;
        
        // Kafa - kompakt, yıpranmış
        const headGradient = ctx.createLinearGradient(centerX - 15, centerY - 35, centerX + 15, centerY - 25);
        headGradient.addColorStop(0, '#2F2F2F');
        headGradient.addColorStop(1, '#1A1A1A');
        ctx.fillStyle = headGradient;
        ctx.beginPath();
        ctx.moveTo(centerX - 12, centerY - 35);
        ctx.lineTo(centerX + 12, centerY - 35);
        ctx.lineTo(centerX + 15, centerY - 25);
        ctx.lineTo(centerX - 15, centerY - 25);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#0A0A0A';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Büyük ağır Gatling Cannon (sağ omuz)
        const gunGradient = ctx.createLinearGradient(centerX + 30, centerY - 25, centerX + 65, centerY - 5);
        gunGradient.addColorStop(0, '#2A2A2A');
        gunGradient.addColorStop(1, '#151515');
        ctx.fillStyle = gunGradient;
        // Gatling gövde - büyük
        ctx.fillRect(centerX + 30, centerY - 25, 25, 18);
        ctx.strokeStyle = '#0A0A0A';
        ctx.lineWidth = 2;
        ctx.strokeRect(centerX + 30, centerY - 25, 25, 18);
        
        // Gatling detayları
        ctx.fillStyle = '#0F0F0F';
        ctx.fillRect(centerX + 32, centerY - 23, 21, 14);
        // Namlu - uzun ve kalın
        ctx.fillStyle = '#1A1A1A';
        ctx.fillRect(centerX + 55, centerY - 18, 20, 8);
        ctx.fillStyle = '#0A0A0A';
        ctx.fillRect(centerX + 57, centerY - 17, 16, 6);
        
        // Neon mavi enerji hatları - gatling üzerinde
        ctx.strokeStyle = '#00BFFF';
        ctx.lineWidth = 2;
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#00BFFF';
        ctx.beginPath();
        ctx.moveTo(centerX + 35, centerY - 22);
        ctx.lineTo(centerX + 50, centerY - 22);
        ctx.moveTo(centerX + 35, centerY - 12);
        ctx.lineTo(centerX + 50, centerY - 12);
        ctx.stroke();
        ctx.shadowBlur = 0;
        
        // Büyük altıgen Missile Launcher Pod (sol omuz)
        const podSize = 20;
        const podX = centerX - 55;
        const podY = centerY - 20;
        
        // Altıgen pod gövde
        const podGradient = ctx.createLinearGradient(podX, podY, podX + podSize, podY + podSize);
        podGradient.addColorStop(0, '#2A2A2A');
        podGradient.addColorStop(1, '#151515');
        ctx.fillStyle = podGradient;
        ctx.beginPath();
        // Altıgen çiz
        for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 3) * i;
            const x = podX + podSize/2 + Math.cos(angle) * (podSize/2);
            const y = podY + podSize/2 + Math.sin(angle) * (podSize/2);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#0A0A0A';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Altıgen iç detaylar
        ctx.fillStyle = '#0F0F0F';
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 3) * i;
            const x = podX + podSize/2 + Math.cos(angle) * (podSize/3);
            const y = podY + podSize/2 + Math.sin(angle) * (podSize/3);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
        
        // Füze delikleri - altıgen içinde
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(podX + podSize/2 - 4, podY + podSize/2, 2, 0, Math.PI * 2);
        ctx.arc(podX + podSize/2, podY + podSize/2, 2, 0, Math.PI * 2);
        ctx.arc(podX + podSize/2 + 4, podY + podSize/2, 2, 0, Math.PI * 2);
        ctx.fill();
        
        // Neon mavi enerji hatları - pod üzerinde
        ctx.strokeStyle = '#00BFFF';
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 6;
        ctx.shadowColor = '#00BFFF';
        ctx.beginPath();
        ctx.moveTo(podX + 3, podY + podSize/2);
        ctx.lineTo(podX + podSize - 3, podY + podSize/2);
        ctx.stroke();
        ctx.shadowBlur = 0;
        
        // 4 Örümcek Bacakları (spider-like legs) - iyileştirilmiş
        const legColor = '#4A4A4A';
        const legDark = '#2A2A2A';
        
        drawSpiderLeg(centerX - 20, centerY + 25, -15, 35, legColor, legDark);
        drawSpiderLeg(centerX + 20, centerY + 25, 15, 35, legColor, legDark);
        drawSpiderLeg(centerX - 15, centerY + 20, -10, 30, legColor, legDark);
        drawSpiderLeg(centerX + 15, centerY + 20, 10, 30, legColor, legDark);
        
        // İnce neon mavi parlayan çizgiler - gövde üzerinde
        ctx.strokeStyle = '#00BFFF';
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#00BFFF';
        // Dikey enerji hatları
        ctx.beginPath();
        ctx.moveTo(centerX - 20, centerY - 25);
        ctx.lineTo(centerX - 20, centerY + 20);
        ctx.moveTo(centerX + 20, centerY - 25);
        ctx.lineTo(centerX + 20, centerY + 20);
        ctx.stroke();
        // Yatay enerji hatları
        ctx.beginPath();
        ctx.moveTo(centerX - 25, centerY - 10);
        ctx.lineTo(centerX + 25, centerY - 10);
        ctx.moveTo(centerX - 25, centerY + 5);
        ctx.lineTo(centerX + 25, centerY + 5);
        ctx.stroke();
        // Köşegen hatlar
        ctx.beginPath();
        ctx.moveTo(centerX - 25, centerY - 25);
        ctx.lineTo(centerX - 30, centerY - 30);
        ctx.moveTo(centerX + 25, centerY - 25);
        ctx.lineTo(centerX + 30, centerY - 30);
        ctx.stroke();
        ctx.shadowBlur = 0;
        
        // Ateş animasyonu - iyileştirilmiş
        if (robot.shootCooldown > 0) {
            const fireGradient = ctx.createRadialGradient(centerX + 60, centerY - 12, 0, centerX + 60, centerY - 12, 6);
            fireGradient.addColorStop(0, '#FFFFFF');
            fireGradient.addColorStop(0.5, '#00BFFF');
            fireGradient.addColorStop(1, '#0080FF');
            ctx.fillStyle = fireGradient;
            ctx.beginPath();
            ctx.arc(centerX + 60, centerY - 12, 6, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
    }
    
    // Örümcek bacağı çizimi (eklemli, mekanik)
    function drawSpiderLeg(startX, startY, offsetX, length, color, darkColor) {
        ctx.save();
        
        // Üst segment (kalça)
        ctx.fillStyle = color;
        ctx.fillRect(startX - 3, startY, 6, length * 0.4);
        ctx.strokeStyle = darkColor;
        ctx.lineWidth = 1;
        ctx.strokeRect(startX - 3, startY, 6, length * 0.4);
        
        // Eklem (mavi enerji)
        ctx.fillStyle = '#00BFFF';
        ctx.beginPath();
        ctx.arc(startX, startY + length * 0.4, 3, 0, Math.PI * 2);
        ctx.fill();
        
        // Orta segment (diz)
        const midY = startY + length * 0.4;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(startX - 3, midY);
        ctx.lineTo(startX + offsetX * 0.6, midY + length * 0.3);
        ctx.lineTo(startX + offsetX * 0.6 + 4, midY + length * 0.3);
        ctx.lineTo(startX + 3, midY);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = darkColor;
        ctx.lineWidth = 1;
        ctx.stroke();
        
        // Alt eklem
        const jointX = startX + offsetX * 0.6;
        const jointY = midY + length * 0.3;
        ctx.fillStyle = '#00BFFF';
        ctx.beginPath();
        ctx.arc(jointX, jointY, 2.5, 0, Math.PI * 2);
        ctx.fill();
        
        // Alt segment (ayak)
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(jointX - 2, jointY);
        ctx.lineTo(jointX + offsetX * 0.4, jointY + length * 0.3);
        ctx.lineTo(jointX + offsetX * 0.4 + 3, jointY + length * 0.3);
        ctx.lineTo(jointX + 2, jointY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        
        // Ayak pençesi
        ctx.fillStyle = darkColor;
        ctx.fillRect(jointX + offsetX * 0.4 - 2, jointY + length * 0.3, 7, 4);
        ctx.fillRect(jointX + offsetX * 0.4 - 1, jointY + length * 0.3 + 4, 2, 3);
        ctx.fillRect(jointX + offsetX * 0.4 + 2, jointY + length * 0.3 + 4, 2, 3);
        ctx.fillRect(jointX + offsetX * 0.4 + 4, jointY + length * 0.3 + 4, 2, 3);
        
        ctx.restore();
    }

    // Arka plan çizimi - Sci-fi savaş alanı (duman ve enkaz)
    function drawBackground() {
        // Harita türüne göre arka plan
        if (selectedMap === 'forest') {
            drawForestBackground();
        } else if (selectedMap === 'ruins') {
            drawRuinsBackground();
        } else {
            drawBattlefieldBackground();
        }
    }
    
    // Savaş alanı arka planı
    function drawBattlefieldBackground() {
        // Gökyüzü - koyu, dumanlı sci-fi atmosfer
        const skyGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        skyGradient.addColorStop(0, '#1A1A2E'); // Koyu mavi-siyah
        skyGradient.addColorStop(0.3, '#16213E'); // Daha koyu
        skyGradient.addColorStop(0.6, '#0F3460'); // Koyu mavi
        skyGradient.addColorStop(1, '#2A2A3A'); // Gri-siyah zemin
        ctx.fillStyle = skyGradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Parallax scroll için offset hesapla
        const bgOffset = cameraX * 0.2;
        const mgOffset = cameraX * 0.5;
        const fgOffset = cameraX;
        
        // Uzak binalar/enkaz (arka plan) - yavaş scroll
        ctx.fillStyle = '#0A0A0A';
        for (let i = 0; i < 15; i++) {
            const buildingX = (i * 300 - bgOffset) % (canvas.width + 300) - 50;
            if (buildingX > -100 && buildingX < canvas.width + 100) {
                const height = 80 + Math.sin(i) * 40;
                ctx.fillRect(buildingX, ground.y - height, 40, height);
                // Pencereler (kırmızı ışık)
                ctx.fillStyle = '#FF0000';
                ctx.fillRect(buildingX + 5, ground.y - height + 10, 8, 8);
                ctx.fillRect(buildingX + 25, ground.y - height + 10, 8, 8);
                ctx.fillStyle = '#0A0A0A';
            }
        }
        
        // Orta plan enkaz - orta hız scroll
        ctx.fillStyle = '#1A1A1A';
        for (let i = 0; i < 12; i++) {
            const debrisX = (i * 250 - mgOffset) % (canvas.width + 250) - 50;
            if (debrisX > -100 && debrisX < canvas.width + 100) {
                // Metal enkaz parçaları
                ctx.fillRect(debrisX, ground.y - 60, 30, 20);
                ctx.fillRect(debrisX + 10, ground.y - 50, 20, 15);
            }
        }
        
        // Ön plan enkaz - normal scroll
        ctx.fillStyle = '#2A2A2A';
        for (let i = 0; i < 10; i++) {
            const debrisX = (i * 200 - fgOffset) % (canvas.width + 200) - 50;
            if (debrisX > -100 && debrisX < canvas.width + 100) {
                ctx.fillRect(debrisX, ground.y - 40, 25, 15);
            }
        }
        
        // Duman efektleri
        drawSmoke();
        
        // Savaş alanı zemin - yıpranmış beton/metal
        const groundGradient = ctx.createLinearGradient(0, ground.y, 0, ground.y + ground.height);
        groundGradient.addColorStop(0, '#3A3A3A');
        groundGradient.addColorStop(0.5, '#2A2A2A');
        groundGradient.addColorStop(1, '#1A1A1A');
        ctx.fillStyle = groundGradient;
        ctx.fillRect(0, ground.y, canvas.width, ground.height);
        
        // Zemin detayları - çatlaklar, hasar
        ctx.strokeStyle = '#1A1A1A';
        ctx.lineWidth = 1;
        for (let i = 0; i < canvas.width; i += 80) {
            const crackX = (i - fgOffset) % canvas.width;
            ctx.beginPath();
            ctx.moveTo(crackX, ground.y);
            ctx.lineTo(crackX + 5, ground.y + 10);
            ctx.lineTo(crackX - 3, ground.y + 20);
            ctx.stroke();
        }
        
        // Neon mavi enerji hatları (zemin üzerinde)
        ctx.strokeStyle = '#00BFFF';
        ctx.lineWidth = 1;
        ctx.shadowBlur = 5;
        ctx.shadowColor = '#00BFFF';
        for (let i = 0; i < 3; i++) {
            const lineX = (i * 300 - fgOffset) % (canvas.width + 300);
            if (lineX > -50 && lineX < canvas.width + 50) {
                ctx.beginPath();
                ctx.moveTo(lineX, ground.y);
                ctx.lineTo(lineX + 200, ground.y);
                ctx.stroke();
            }
        }
        ctx.shadowBlur = 0;
    }
    
    // Orman arka planı
    function drawForestBackground() {
        const skyGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        skyGradient.addColorStop(0, '#4A90A4');
        skyGradient.addColorStop(0.3, '#5BA373');
        skyGradient.addColorStop(0.6, '#6B8E23');
        skyGradient.addColorStop(1, '#556B2F');
        ctx.fillStyle = skyGradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        const bgOffset = cameraX * 0.2;
        const mgOffset = cameraX * 0.5;
        const fgOffset = cameraX;
        
        // Ağaçlar
        ctx.fillStyle = '#2F4F2F';
        for (let i = 0; i < 15; i++) {
            const treeX = (i * 250 - bgOffset) % (canvas.width + 250) - 50;
            if (treeX > -100 && treeX < canvas.width + 100) {
                drawTree(treeX, ground.y - 120, 60 + Math.sin(i) * 10);
            }
        }
        
        // Çim zemin
        ctx.fillStyle = '#6B8E23';
        ctx.fillRect(0, ground.y, canvas.width, ground.height);
    }
    
    // Harabeler arka planı
    function drawRuinsBackground() {
        const skyGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        skyGradient.addColorStop(0, '#2A2A2A');
        skyGradient.addColorStop(0.5, '#1A1A1A');
        skyGradient.addColorStop(1, '#0A0A0A');
        ctx.fillStyle = skyGradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        const bgOffset = cameraX * 0.2;
        const fgOffset = cameraX;
        
        // Yıkık binalar
        ctx.fillStyle = '#1A1A1A';
        for (let i = 0; i < 12; i++) {
            const buildingX = (i * 300 - bgOffset) % (canvas.width + 300) - 50;
            if (buildingX > -100 && buildingX < canvas.width + 100) {
                const height = 100 + Math.sin(i) * 50;
                ctx.fillRect(buildingX, ground.y - height, 60, height);
                // Pencereler
                ctx.fillStyle = '#FF0000';
                ctx.fillRect(buildingX + 10, ground.y - height + 20, 15, 15);
                ctx.fillStyle = '#1A1A1A';
            }
        }
        
        // Enkaz zemin
        ctx.fillStyle = '#2A2A2A';
        ctx.fillRect(0, ground.y, canvas.width, ground.height);
    }
    
    // Duman efekti
    function drawSmoke() {
        const smokeOffset = cameraX * 0.3;
        for (let i = 0; i < 8; i++) {
            const smokeX = (i * 400 - smokeOffset) % (canvas.width + 400);
            if (smokeX > -100 && smokeX < canvas.width + 100) {
                const smokeY = ground.y - 30 - Math.sin(i) * 20;
                const smokeSize = 40 + Math.sin(i * 2) * 20;
                
                // Duman gradient
                const smokeGradient = ctx.createRadialGradient(
                    smokeX, smokeY, 0,
                    smokeX, smokeY, smokeSize
                );
                smokeGradient.addColorStop(0, 'rgba(100, 100, 100, 0.6)');
                smokeGradient.addColorStop(0.5, 'rgba(80, 80, 80, 0.4)');
                smokeGradient.addColorStop(1, 'rgba(60, 60, 60, 0)');
                ctx.fillStyle = smokeGradient;
                ctx.beginPath();
                ctx.arc(smokeX, smokeY, smokeSize, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    function drawTree(x, y, height) {
        // Gövde
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(x - 6, y, 12, height);
        
        // Yapraklar - daha büyük ve çok katmanlı
        ctx.fillStyle = '#228B22';
        ctx.beginPath();
        ctx.arc(x, y - 15, height * 0.7, 0, Math.PI * 2);
        ctx.fill();
        
        // İkinci katman yapraklar
        ctx.fillStyle = '#32CD32';
        ctx.beginPath();
        ctx.arc(x - 8, y - 20, height * 0.4, 0, Math.PI * 2);
        ctx.arc(x + 8, y - 20, height * 0.4, 0, Math.PI * 2);
        ctx.fill();
        
        // Üçüncü katman
        ctx.fillStyle = '#228B22';
        ctx.beginPath();
        ctx.arc(x, y - 25, height * 0.3, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawBush(x, y, size) {
        ctx.fillStyle = '#2D5016';
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.arc(x + size * 0.6, y, size * 0.8, 0, Math.PI * 2);
        ctx.arc(x - size * 0.6, y, size * 0.8, 0, Math.PI * 2);
        ctx.fill();
        
        // Çalı detayları
        ctx.fillStyle = '#3D6B1F';
        ctx.beginPath();
        ctx.arc(x, y - 5, size * 0.6, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawFallingLeaves() {
        // Rastgele yapraklar
        ctx.fillStyle = 'rgba(255, 140, 0, 0.6)';
        for (let i = 0; i < 8; i++) {
            const x = (Date.now() * 0.01 + i * 100) % canvas.width;
            const y = (Date.now() * 0.05 + i * 50) % (ground.y - 50);
            ctx.fillRect(x, y, 4, 4);
        }
    }

    // Mermi çizimi - farklı silah türleri
    function drawBullets() {
        bullets.forEach((bullet) => {
            const screenX = bullet.x - cameraX;
            if (screenX > -50 && screenX < canvas.width + 50) {
                if (bullet.type === 'laser') {
                    // Lazer çizimi
                    ctx.strokeStyle = bullet.color;
                    ctx.lineWidth = 3;
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = bullet.color;
                    ctx.beginPath();
                    ctx.moveTo(screenX, bullet.y);
                    ctx.lineTo(screenX - robot.direction * 20, bullet.y);
                    ctx.stroke();
                    ctx.shadowBlur = 0;
                    
                    // Lazer çekirdeği
                    ctx.fillStyle = '#FFFFFF';
                    ctx.beginPath();
                    ctx.arc(screenX, bullet.y, 2, 0, Math.PI * 2);
                    ctx.fill();
                } else if (bullet.type === 'missile') {
                    // Füze çizimi
                    const gradient = ctx.createRadialGradient(screenX, bullet.y, 0, screenX, bullet.y, bullet.radius);
                    gradient.addColorStop(0, '#FFFFFF');
                    gradient.addColorStop(0.5, bullet.color);
                    gradient.addColorStop(1, '#8B0000');
                    ctx.fillStyle = gradient;
                    ctx.beginPath();
                    ctx.arc(screenX, bullet.y, bullet.radius, 0, Math.PI * 2);
                    ctx.fill();
                    
                    // Füze alevi
                    ctx.fillStyle = '#FFA500';
                    ctx.beginPath();
                    ctx.arc(screenX - robot.direction * 5, bullet.y, 4, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    // Normal mermi
                    ctx.fillStyle = bullet.color;
                    ctx.beginPath();
                    ctx.arc(screenX, bullet.y, bullet.radius, 0, Math.PI * 2);
                    ctx.fill();
                    
                    ctx.fillStyle = '#FFFFFF';
                    ctx.beginPath();
                    ctx.arc(screenX - 2, bullet.y - 2, 2, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        });
        
        // Düşman mermileri
        enemyBullets.forEach((bullet) => {
            const screenX = bullet.x - cameraX;
            if (screenX > -50 && screenX < canvas.width + 50) {
                ctx.fillStyle = bullet.color;
                ctx.beginPath();
                ctx.arc(screenX, bullet.y, bullet.radius, 0, Math.PI * 2);
                ctx.fill();
                
                ctx.fillStyle = '#FF8080';
                ctx.beginPath();
                ctx.arc(screenX - 1, bullet.y - 1, 2, 0, Math.PI * 2);
                ctx.fill();
            }
        });
    }

    // Parçacık çizimi
    function drawParticles() {
        particles.forEach((particle) => {
            const screenX = particle.x - cameraX;
            if (screenX > -50 && screenX < canvas.width + 50) {
                const alpha = particle.life / (particle.maxLife || 30);
                ctx.fillStyle = particle.color;
                ctx.globalAlpha = alpha;
                const size = particle.size || 3;
                ctx.fillRect(screenX - size/2, particle.y - size/2, size, size);
                ctx.globalAlpha = 1;
            }
        });
    }
    
    // Patlama çizimi
    function drawExplosions() {
        explosions.forEach((explosion, index) => {
            const screenX = explosion.x - cameraX;
            if (screenX > -100 && screenX < canvas.width + 100) {
                const progress = 1 - (explosion.life / explosion.maxLife);
                const size = explosion.size * progress;
                const alpha = 1 - progress;
                
                // Dış halka
                const outerGradient = ctx.createRadialGradient(screenX, explosion.y, 0, screenX, explosion.y, size);
                outerGradient.addColorStop(0, `rgba(255, 200, 0, ${alpha})`);
                outerGradient.addColorStop(0.5, `rgba(255, 100, 0, ${alpha * 0.7})`);
                outerGradient.addColorStop(1, `rgba(255, 0, 0, 0)`);
                ctx.fillStyle = outerGradient;
                ctx.beginPath();
                ctx.arc(screenX, explosion.y, size, 0, Math.PI * 2);
                ctx.fill();
                
                // İç çekirdek
                const innerGradient = ctx.createRadialGradient(screenX, explosion.y, 0, screenX, explosion.y, size * 0.5);
                innerGradient.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
                innerGradient.addColorStop(1, `rgba(255, 200, 0, 0)`);
                ctx.fillStyle = innerGradient;
                ctx.beginPath();
                ctx.arc(screenX, explosion.y, size * 0.5, 0, Math.PI * 2);
                ctx.fill();
            }
            
            explosion.life--;
            if (explosion.life <= 0) {
                explosions.splice(index, 1);
            }
        });
    }

    // Düşman robot oluştur
    function spawnEnemy() {
        if (enemies.length === 0) { // Sadece bir düşman olsun
            enemies.push({
                x: nextEnemySpawnX,
                y: ground.y - 80,
                width: 60,
                height: 80,
                speed: 2 + Math.random() * 2,
                velocityY: 0,
                onGround: true,
                health: 50,
                maxHealth: 50,
                direction: -1, // Oyuncuya doğru
                shootCooldown: 0,
                shootTimer: 60 + Math.random() * 60
            });
        }
    }
    
    // Patlama efekti oluştur
    function createExplosion(x, y, size = 50) {
        for (let i = 0; i < 20; i++) {
            particles.push({
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10,
                life: 60,
                maxLife: 60,
                color: `hsl(${Math.random() * 60}, 100%, ${50 + Math.random() * 50}%)`,
                size: 3 + Math.random() * 5
            });
        }
        
        explosions.push({
            x: x,
            y: y,
            size: size,
            life: 30,
            maxLife: 30
        });
        
        // Ekran sarsıntısı
        screenShake = Math.max(screenShake, size * 0.1);
        
        // Patlama sesi
        playExplosionSound();
    }
    
    // Güçlendirme oluştur
    function createPowerUp(x, y, type = 'health') {
        powerUps.push({
            x: x,
            y: y,
            type: type, // 'health', 'speed', 'damage', 'weapon', 'ability'
            size: 15,
            rotation: 0,
            life: 600 // 10 saniye
        });
    }
    
    // Özel yetenek kullanma
    function useAbility(abilityType) {
        if (abilityCooldowns[abilityType] > 0) return;
        
        if (abilityType === 'shield') {
            activeShield = true;
            abilityCooldowns.shield = 600; // 10 saniye cooldown
            setTimeout(() => {
                activeShield = false;
            }, 5000); // 5 saniye süre
        } else if (abilityType === 'rapidFire') {
            rapidFireActive = true;
            abilityCooldowns.rapidFire = 900; // 15 saniye cooldown
            setTimeout(() => {
                rapidFireActive = false;
            }, 3000); // 3 saniye süre
        } else if (abilityType === 'megaBomb') {
            // Tüm düşmanlara hasar ver
            enemies.forEach(enemy => {
                enemy.health -= 50;
                createExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, 60);
            });
            bosses.forEach(boss => {
                boss.health -= 100;
                createExplosion(boss.x + boss.width / 2, boss.y + boss.height / 2, 80);
            });
            abilityCooldowns.megaBomb = 1200; // 20 saniye cooldown
        }
    }
    
    // Seviye sistemi
    function addXP(amount) {
        gameStats.xp += amount;
        while (gameStats.xp >= gameStats.xpToNextLevel) {
            gameStats.xp -= gameStats.xpToNextLevel;
            gameStats.level++;
            gameStats.xpToNextLevel = Math.floor(gameStats.xpToNextLevel * 1.5);
            levelUp();
        }
    }
    
    function levelUp() {
        // Seviye atlama bonusları
        maxHealth += 10;
        health = maxHealth;
        robot.baseSpeed += 0.5;
        robot.baseJumpPower += 1;
        
        // Seviye atlama efekti
        createExplosion(robot.x + robot.width / 2 + cameraX, robot.y + robot.height / 2, 100);
        playSound(600, 0.3, 'sine');
    }
    
    // Güçlendirme çizimi
    function drawPowerUps() {
        powerUps.forEach((powerUp, index) => {
            const screenX = powerUp.x - cameraX;
            if (screenX > -50 && screenX < canvas.width + 50) {
                ctx.save();
                ctx.translate(screenX, powerUp.y);
                ctx.rotate(powerUp.rotation);
                
                // Güçlendirme türüne göre renk
                let color = '#00FF00';
                if (powerUp.type === 'speed') color = '#00BFFF';
                if (powerUp.type === 'damage') color = '#FF0000';
                
                // Parlayan efekt
                ctx.fillStyle = color;
                ctx.shadowBlur = 10;
                ctx.shadowColor = color;
                ctx.beginPath();
                ctx.arc(0, 0, powerUp.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.shadowBlur = 0;
                
                // İç çekirdek
                ctx.fillStyle = '#FFFFFF';
                ctx.beginPath();
                ctx.arc(0, 0, powerUp.size * 0.5, 0, Math.PI * 2);
                ctx.fill();
                
                ctx.restore();
                
                powerUp.rotation += 0.05;
                powerUp.life--;
                
                if (powerUp.life <= 0) {
                    powerUps.splice(index, 1);
                }
            }
        });
    }

    // Düşman robot çizimi (oyuncu robotuyla aynı)
    function drawEnemy(enemy) {
        ctx.save();
        const screenX = enemy.x - cameraX;
        const screenY = enemy.y;
        
        // Ekran dışındaysa çizme
        if (screenX < -100 || screenX > canvas.width + 100) {
            ctx.restore();
            return;
        }
        
        ctx.translate(screenX + enemy.width / 2, screenY + enemy.height / 2);
        ctx.scale(enemy.direction, 1);
        
        const centerX = 0;
        const centerY = 0;
        
        // Gölge
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.ellipse(0, centerY + 50, 35, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Ana gövde - gradient
        const enemyTorsoGradient = ctx.createLinearGradient(centerX - 30, centerY - 30, centerX + 30, centerY + 25);
        enemyTorsoGradient.addColorStop(0, '#6A3A3A');
        enemyTorsoGradient.addColorStop(0.5, '#5A2A2A');
        enemyTorsoGradient.addColorStop(1, '#4A1A1A');
        ctx.fillStyle = enemyTorsoGradient;
        ctx.beginPath();
        ctx.moveTo(centerX - 25, centerY - 30);
        ctx.lineTo(centerX + 25, centerY - 30);
        ctx.lineTo(centerX + 30, centerY + 10);
        ctx.lineTo(centerX + 20, centerY + 25);
        ctx.lineTo(centerX - 20, centerY + 25);
        ctx.lineTo(centerX - 30, centerY + 10);
        ctx.closePath();
        ctx.fill();
        
        ctx.strokeStyle = '#7A4A4A';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // İç gölge
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.fillRect(centerX - 20, centerY - 25, 40, 20);
        
        // Zırh plakaları
        ctx.fillStyle = '#4A1A1A';
        ctx.fillRect(centerX - 20, centerY - 25, 40, 5);
        ctx.fillRect(centerX - 15, centerY - 5, 30, 3);
        ctx.fillRect(centerX - 15, centerY + 8, 30, 3);
        
        // Kırmızı enerji çekirdeği - parlayan
        const enemyCoreGradient = ctx.createRadialGradient(centerX, centerY - 5, 0, centerX, centerY - 5, 12);
        enemyCoreGradient.addColorStop(0, '#FFFFFF');
        enemyCoreGradient.addColorStop(0.3, '#FF8080');
        enemyCoreGradient.addColorStop(0.7, '#FF4040');
        enemyCoreGradient.addColorStop(1, '#802020');
        ctx.fillStyle = enemyCoreGradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY - 5, 12, 0, Math.PI * 2);
        ctx.fill();
        
        // Çekirdek parıltısı
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.beginPath();
        ctx.arc(centerX - 2, centerY - 7, 3, 0, Math.PI * 2);
        ctx.fill();
        
        // Kafa - gradient
        const enemyHeadGradient = ctx.createLinearGradient(centerX - 15, centerY - 35, centerX + 15, centerY - 25);
        enemyHeadGradient.addColorStop(0, '#7A4A4A');
        enemyHeadGradient.addColorStop(1, '#5A2A2A');
        ctx.fillStyle = enemyHeadGradient;
        ctx.beginPath();
        ctx.moveTo(centerX - 12, centerY - 35);
        ctx.lineTo(centerX + 12, centerY - 35);
        ctx.lineTo(centerX + 15, centerY - 25);
        ctx.lineTo(centerX - 15, centerY - 25);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#3A1A1A';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Göz (kırmızı) - parlayan
        const eyeGradient = ctx.createLinearGradient(centerX - 3, centerY - 32, centerX + 3, centerY - 28);
        eyeGradient.addColorStop(0, '#FF8080');
        eyeGradient.addColorStop(1, '#FF4040');
        ctx.fillStyle = eyeGradient;
        ctx.fillRect(centerX - 3, centerY - 32, 6, 4);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(centerX - 1, centerY - 31, 2, 2);
        
        // Gatling Gun - detaylı
        const enemyGunGradient = ctx.createLinearGradient(centerX - 48, centerY - 20, centerX - 30, centerY - 8);
        enemyGunGradient.addColorStop(0, '#5A2A2A');
        enemyGunGradient.addColorStop(1, '#3A1A1A');
        ctx.fillStyle = enemyGunGradient;
        ctx.fillRect(centerX - 48, centerY - 20, 18, 12);
        ctx.fillStyle = '#2A0A0A';
        ctx.fillRect(centerX - 46, centerY - 18, 14, 8);
        ctx.fillStyle = '#4A1A1A';
        ctx.fillRect(centerX - 60, centerY - 15, 12, 6);
        ctx.fillStyle = '#1A0A0A';
        ctx.fillRect(centerX - 58, centerY - 14, 8, 4);
        
        // Missile Pod - detaylı
        const enemyPodGradient = ctx.createLinearGradient(centerX + 30, centerY - 20, centerX + 48, centerY - 8);
        enemyPodGradient.addColorStop(0, '#5A2A2A');
        enemyPodGradient.addColorStop(1, '#3A1A1A');
        ctx.fillStyle = enemyPodGradient;
        ctx.fillRect(centerX + 30, centerY - 20, 18, 12);
        ctx.fillStyle = '#2A0A0A';
        ctx.fillRect(centerX + 32, centerY - 18, 14, 8);
        ctx.fillStyle = '#0A0A0A';
        ctx.beginPath();
        ctx.arc(centerX + 38, centerY - 14, 2.5, 0, Math.PI * 2);
        ctx.arc(centerX + 42, centerY - 14, 2.5, 0, Math.PI * 2);
        ctx.arc(centerX + 46, centerY - 14, 2.5, 0, Math.PI * 2);
        ctx.fill();
        
        // 4 Bacak - iyileştirilmiş
        const legColor = '#5A2A2A';
        const legDark = '#3A1A1A';
        drawSpiderLeg(centerX - 20, centerY + 25, -15, 35, legColor, legDark);
        drawSpiderLeg(centerX + 20, centerY + 25, 15, 35, legColor, legDark);
        drawSpiderLeg(centerX - 15, centerY + 20, -10, 30, legColor, legDark);
        drawSpiderLeg(centerX + 15, centerY + 20, 10, 30, legColor, legDark);
        
        // Can barı
        const healthPercent = enemy.health / enemy.maxHealth;
        ctx.fillStyle = '#FF0000';
        ctx.fillRect(centerX - 30, centerY - 45, 60, 4);
        ctx.fillStyle = '#00FF00';
        ctx.fillRect(centerX - 30, centerY - 45, 60 * healthPercent, 4);
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1;
        ctx.strokeRect(centerX - 30, centerY - 45, 60, 4);
        
        ctx.restore();
    }

    // Düşman ateş etme
    function enemyShoot(enemy) {
        const bulletX = enemy.x + (enemy.width / 2);
        const bulletY = enemy.y + (enemy.height / 2);
        enemyBullets.push({
            x: bulletX,
            y: bulletY,
            vx: enemy.direction * 8,
            vy: 0,
            radius: 5,
            color: '#FF4040'
        });
    }

    // Çarpışma tespiti
    function checkCollision(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }

    // Güncelleme fonksiyonu
    function update() {
        // Yerçekimi
        robot.velocityY += 0.8;
        
        // Hareket kontrolü
        let moved = false;
        if (keys.left) {
            robot.x -= robot.speed;
            robot.direction = -1;
            moved = true;
        }
        if (keys.right) {
            robot.x += robot.speed;
            robot.direction = 1;
            moved = true;
        }
        
        // Harita scroll (robot sağa giderse)
        if (keys.right && robot.x > canvas.width * 0.6) {
            cameraX += robot.speed;
            robot.x -= robot.speed; // Robot pozisyonunu sabit tut
        }
        
        // Y pozisyonu güncelleme
        robot.y += robot.velocityY;
        
        // Zemin kontrolü
        if (robot.y + robot.height >= ground.y) {
            robot.y = ground.y - robot.height;
            robot.velocityY = 0;
            robot.onGround = true;
        } else {
            robot.onGround = false;
        }
        
        // Robot sınır kontrolü (ekran içinde kal)
        if (robot.x < 50) robot.x = 50;
        if (robot.x + robot.width > canvas.width - 50) robot.x = canvas.width - robot.width - 50;
        
        // Güçlendirme toplama
        const playerWorldX = robot.x + cameraX;
        const robotRect = {
            x: playerWorldX,
            y: robot.y,
            width: robot.width,
            height: robot.height
        };
        
        for (let i = powerUps.length - 1; i >= 0; i--) {
            const powerUp = powerUps[i];
            const powerUpRect = {
                x: powerUp.x - powerUp.size,
                y: powerUp.y - powerUp.size,
                width: powerUp.size * 2,
                height: powerUp.size * 2
            };
            
            if (checkCollision(robotRect, powerUpRect)) {
                // Güçlendirme toplandı
                if (powerUp.type === 'health') {
                    health = Math.min(maxHealth, health + 30);
                } else if (powerUp.type === 'speed') {
                    robot.baseSpeed = Math.min(10, robot.baseSpeed + 0.5);
                    applyCharacterStats();
                } else if (powerUp.type === 'damage') {
                    // Hasar artışı
                }
                powerUps.splice(i, 1);
                playSound(600, 0.2, 'sine');
            }
        }
        
        // Düşman spawn - ilerleyince gelir
        if (enemies.length === 0 && bosses.length === 0 && playerWorldX >= nextEnemySpawnX - 100) {
            spawnEnemy();
        }
        
        // Boss spawn - belirli mesafede
        if (bosses.length === 0 && enemies.length === 0 && playerWorldX >= nextBossSpawnX - 200) {
            spawnBoss();
        }
        
        // Düşman güncelleme
        for (let i = enemies.length - 1; i >= 0; i--) {
            const enemy = enemies[i];
            
            // Düşman hareketi (oyuncuya doğru)
            const playerWorldX = robot.x + cameraX; // Oyuncu dünya koordinatı
            const enemyWorldX = enemy.x;
            
            if (enemyWorldX > playerWorldX + 100) {
                enemy.x -= enemy.speed;
            } else if (enemyWorldX < playerWorldX - 100) {
                enemy.x += enemy.speed;
            }
            
            const enemyScreenX = enemy.x - cameraX;
            
            // Yerçekimi
            enemy.velocityY += 0.8;
            enemy.y += enemy.velocityY;
            
            if (enemy.y + enemy.height >= ground.y) {
                enemy.y = ground.y - enemy.height;
                enemy.velocityY = 0;
                enemy.onGround = true;
            }
            
            // Düşman ateş etme
            enemy.shootTimer--;
            const playerScreenX = robot.x;
            if (enemy.shootTimer <= 0 && Math.abs(enemyScreenX - playerScreenX) < 400) {
                enemyShoot(enemy);
                enemy.shootTimer = 60 + Math.random() * 60;
            }
            
            // Ekran çok gerisinde kaldıysa sil
            if (enemy.x < cameraX - 200) {
                enemies.splice(i, 1);
                continue;
            }
            
            // Oyuncu mermileri ile çarpışma
            for (let j = bullets.length - 1; j >= 0; j--) {
                const bullet = bullets[j];
                const bulletRect = {
                    x: bullet.x - bullet.radius,
                    y: bullet.y - bullet.radius,
                    width: bullet.radius * 2,
                    height: bullet.radius * 2
                };
                const enemyRect = {
                    x: enemy.x,
                    y: enemy.y,
                    width: enemy.width,
                    height: enemy.height
                };
                
                if (checkCollision(bulletRect, enemyRect)) {
                    const bullet = bullets[j];
                    const damage = bullet.damage || 10;
                    
                    enemy.health -= damage;
                    bullets.splice(j, 1);
                    
                    // Füze patlaması
                    if (bullet.type === 'missile' && bullet.explosionRadius) {
                        createExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, bullet.explosionRadius);
                        // Yakındaki düşmanlara da hasar ver
                        enemies.forEach((e, idx) => {
                            if (idx !== i) {
                                const dist = Math.sqrt(
                                    Math.pow(e.x - enemy.x, 2) + Math.pow(e.y - enemy.y, 2)
                                );
                                if (dist < bullet.explosionRadius) {
                                    e.health -= damage * 0.5;
                                }
                            }
                        });
                    } else {
                        // Normal vuruş efekti
                        createExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, 20);
                    }
                    
                    if (enemy.health <= 0) {
                        // Düşman öldü - büyük patlama
                        createExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, 80);
                        enemies.splice(i, 1);
                        score += 100;
                        gameStats.enemiesKilled++;
                        gameStats.bulletsHit++;
                        addXP(20); // XP kazan
                        // Can ödülü
                        health = Math.min(maxHealth, health + 20);
                        
                        // Rastgele güçlendirme düşür
                        if (Math.random() < 0.3) {
                            const powerUpTypes = ['health', 'speed', 'damage', 'weapon', 'ability'];
                            const powerUpType = powerUpTypes[Math.floor(Math.random() * powerUpTypes.length)];
                            createPowerUp(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, powerUpType);
                        }
                        
                        // Sonraki düşman için pozisyon belirle
                        nextEnemySpawnX = playerWorldX + 800 + Math.random() * 400;
                        break;
                    }
                }
            }
        }
        
        // Oyuncu mermi güncelleme
        for (let i = bullets.length - 1; i >= 0; i--) {
            bullets[i].x += bullets[i].vx;
            bullets[i].y += bullets[i].vy;
            
            if (bullets[i].x < cameraX - 100 || bullets[i].x > cameraX + canvas.width + 100 || 
                bullets[i].y < 0 || bullets[i].y > canvas.height) {
                bullets.splice(i, 1);
            }
        }
        
        // Düşman mermi güncelleme
        for (let i = enemyBullets.length - 1; i >= 0; i--) {
            enemyBullets[i].x += enemyBullets[i].vx;
            enemyBullets[i].y += enemyBullets[i].vy;
            
            // Oyuncu ile çarpışma (robot.x ekran koordinatı, bullet.x dünya koordinatı)
            const bulletRect = {
                x: enemyBullets[i].x - enemyBullets[i].radius,
                y: enemyBullets[i].y - enemyBullets[i].radius,
                width: enemyBullets[i].radius * 2,
                height: enemyBullets[i].radius * 2
            };
            const robotWorldX = robot.x + cameraX; // Robot dünya koordinatı
            const robotRect = {
                x: robotWorldX,
                y: robot.y,
                width: robot.width,
                height: robot.height
            };
            
            if (checkCollision(bulletRect, robotRect)) {
                health -= 5;
                enemyBullets.splice(i, 1);
                
                // Vuruş efekti
                const robotWorldX = robot.x + cameraX;
                createExplosion(robotWorldX + robot.width / 2, robot.y + robot.height / 2, 15);
                
                if (health <= 0) {
                    health = 0;
                    gameOver = true;
                    // Robot patlaması
                    const robotWorldX = robot.x + cameraX;
                    createExplosion(robotWorldX + robot.width / 2, robot.y + robot.height / 2, 100);
                }
                continue;
            }
            
            // Ekran dışına çıkan mermileri kaldır
            if (enemyBullets[i].x < cameraX - 100 || enemyBullets[i].x > cameraX + canvas.width + 100 || 
                enemyBullets[i].y < 0 || enemyBullets[i].y > canvas.height) {
                enemyBullets.splice(i, 1);
            }
        }
        
        // Parçacık güncelleme
        for (let i = particles.length - 1; i >= 0; i--) {
            particles[i].x += particles[i].vx;
            particles[i].y += particles[i].vy;
            particles[i].life--;
            
            if (particles[i].life <= 0) {
                particles.splice(i, 1);
            }
        }
        
        // Ateş bekleme süresi
        if (robot.shootCooldown > 0) {
            robot.shootCooldown--;
        }
        
        // Yetenek cooldown'ları güncelle
        Object.keys(abilityCooldowns).forEach(key => {
            if (abilityCooldowns[key] > 0) {
                abilityCooldowns[key]--;
            }
        });
        
        // Skor artışı (zaman bazlı)
        score += 0.1;
        updateUI();
    }

    // UI güncelleme
    function updateUI() {
        const scoreEl = document.getElementById('score');
        const healthEl = document.getElementById('health');
        const maxHealthEl = document.getElementById('maxHealth');
        const healthBarFill = document.getElementById('healthBarFill');
        const enemyCountEl = document.getElementById('enemyCount');
        const bossCountEl = document.getElementById('bossCount');
        const levelEl = document.getElementById('level');
        const xpEl = document.getElementById('xp');
        const xpToNextEl = document.getElementById('xpToNext');
        const currentWeaponEl = document.getElementById('currentWeapon');
        const shieldBtn = document.getElementById('shieldBtn');
        const rapidFireBtn = document.getElementById('rapidFireBtn');
        const megaBombBtn = document.getElementById('megaBombBtn');
        
        if (scoreEl) scoreEl.textContent = Math.floor(score);
        if (healthEl) healthEl.textContent = Math.ceil(health);
        if (maxHealthEl) maxHealthEl.textContent = maxHealth;
        if (enemyCountEl) enemyCountEl.textContent = enemies.length;
        if (bossCountEl) bossCountEl.textContent = bosses.length;
        if (levelEl) levelEl.textContent = gameStats.level;
        if (xpEl) xpEl.textContent = Math.floor(gameStats.xp);
        if (xpToNextEl) xpToNextEl.textContent = gameStats.xpToNextLevel;
        
        // Silah adı
        if (currentWeaponEl) {
            const weaponNames = {
                'bullet': 'Mermi',
                'laser': 'Lazer',
                'missile': 'Füze'
            };
            currentWeaponEl.textContent = weaponNames[selectedWeapon] || 'Mermi';
        }
        
        // Yetenek butonları
        if (shieldBtn) {
            shieldBtn.disabled = abilityCooldowns.shield > 0;
            shieldBtn.style.opacity = abilityCooldowns.shield > 0 ? '0.5' : '1';
            shieldBtn.style.borderColor = activeShield ? '#00FF00' : '#00BFFF';
        }
        if (rapidFireBtn) {
            rapidFireBtn.disabled = abilityCooldowns.rapidFire > 0;
            rapidFireBtn.style.opacity = abilityCooldowns.rapidFire > 0 ? '0.5' : '1';
            rapidFireBtn.style.borderColor = rapidFireActive ? '#00FF00' : '#00BFFF';
        }
        if (megaBombBtn) {
            megaBombBtn.disabled = abilityCooldowns.megaBomb > 0;
            megaBombBtn.style.opacity = abilityCooldowns.megaBomb > 0 ? '0.5' : '1';
        }
        
        // Can barı güncelle
        if (healthBarFill) {
            const healthPercent = (health / maxHealth) * 100;
            healthBarFill.style.width = healthPercent + '%';
        }
        
        // Oyun bitti kontrolü
        if (health <= 0 && !gameOver) {
            gameOver = true;
            showGameOverStats();
        }
    }
    
    // Oyun sonu istatistiklerini göster
    function showGameOverStats() {
        const gameOverScreen = document.getElementById('gameOverScreen');
        if (!gameOverScreen) return;
        
        const finalScore = Math.floor(score);
        const finalEnemiesKilled = gameStats.enemiesKilled;
        const finalPlayTime = gameStats.playTime;
        const finalBulletsFired = gameStats.bulletsFired;
        const accuracy = gameStats.bulletsFired > 0 
            ? Math.floor((gameStats.bulletsHit / gameStats.bulletsFired) * 100) 
            : 0;
        
        // Bu oyunun istatistikleri
        document.getElementById('finalScore').textContent = finalScore;
        document.getElementById('finalEnemiesKilled').textContent = finalEnemiesKilled;
        document.getElementById('finalPlayTime').textContent = finalPlayTime;
        document.getElementById('finalBulletsFired').textContent = finalBulletsFired;
        document.getElementById('finalAccuracy').textContent = accuracy;
        
        // İstatistikleri kaydet
        const playTimeMinutes = finalPlayTime / 60;
        updateUserStats(finalScore, finalEnemiesKilled, playTimeMinutes, gameStats.bossesKilled);
        
        // Toplam istatistikleri yükle
        const user = getCurrentUser();
        if (user) {
            document.getElementById('totalHighScore').textContent = user.stats.highScore;
            document.getElementById('totalGamesPlayed').textContent = user.stats.gamesPlayed;
            document.getElementById('totalEnemiesKilled').textContent = user.stats.enemiesKilled;
            document.getElementById('totalPlayTime').textContent = Math.floor(user.stats.playTime);
            const avgScore = user.stats.gamesPlayed > 0 
                ? Math.floor(user.stats.highScore / user.stats.gamesPlayed) 
                : 0;
            document.getElementById('averageScore').textContent = avgScore;
        }
        
        // Başarımları kontrol et
        checkAchievements();
        
        gameOverScreen.classList.remove('hidden');
    }
    
    // Başarımları kontrol et
    function checkAchievements() {
        const user = getCurrentUser();
        if (!user) return;
        
        // Başarımlar otomatik olarak loadAchievements'da kontrol ediliyor
        loadAchievements();
    }

    // Ana oyun döngüsü
    function gameLoop() {
        // Ekranı temizle
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Çizimler
        drawBackground();
        drawBullets();
        drawParticles();
        drawExplosions();
        
        // Düşman robotları çiz
        enemies.forEach(enemy => drawEnemy(enemy));
        
        // Boss robotları çiz
        bosses.forEach(boss => drawBoss(boss));
        
        // Oyuncu robotu çiz
        drawRobot();
        
        // Kalkan efekti
        if (activeShield) {
            const robotWorldX = robot.x + cameraX;
            ctx.strokeStyle = '#00BFFF';
            ctx.lineWidth = 3;
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#00BFFF';
            ctx.beginPath();
            ctx.arc(robotWorldX + robot.width / 2, robot.y + robot.height / 2, 50, 0, Math.PI * 2);
            ctx.stroke();
            ctx.shadowBlur = 0;
        }
        
        // Oyun bitti mesajı
        if (gameOver) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 48px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('OYUN BİTTİ', canvas.width / 2, canvas.height / 2 - 20);
            ctx.font = '24px Arial';
            ctx.fillText(`Skor: ${Math.floor(score)}`, canvas.width / 2, canvas.height / 2 + 30);
        }
        
        // Güncelleme
        if (!gameOver) {
            update();
        }
        
        requestAnimationFrame(gameLoop);
    }

    // Oyunu başlat
    gameLoop();
    
    // Sayfa kapanırken otomatik kaydet
    window.addEventListener('beforeunload', () => {
        if (!gameOver) {
            saveGameState();
        }
    });
    
    // Oyun bittiğinde kaydı temizle
    const originalShowGameOverStats = showGameOverStats;
    showGameOverStats = function() {
        const user = getCurrentUser();
        if (user) {
            localStorage.removeItem(`savedGame_${user.username}`);
        }
        if (autoSaveInterval) {
            clearInterval(autoSaveInterval);
        }
        if (originalShowGameOverStats) {
            originalShowGameOverStats();
        }
    };
}

