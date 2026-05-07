let videoStream = null;   
let faceMesh = null;      
let mpCamera = null;     
let blinkCooldown = false; // 眨眼冷却开关，防止一次眨眼触发多次
let cameraActive = false; 

// MediaPipe FaceMesh 会检测脸上468个关键点
const LEFT_EYE  = [362, 385, 387, 263, 373, 380];
const RIGHT_EYE = [33,  160, 158, 133, 153, 144];


// ── 函数1：切换屏幕 ──
function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}


// ── 函数2：生成选牌网格 ──
function buildGrid() {
  const grid = document.getElementById('grid');
  grid.innerHTML = '';

  const shuffled = Tarot.shuffle();

  shuffled.forEach(card => {
    const btn = document.createElement('button'); 
    btn.className = 'card-btn';                   
    btn.textContent = '✦';                        
    btn.addEventListener('click', () => reveal(card.id)); 
    grid.appendChild(btn);                        
  });
}


// ── 函数3：翻牌显示结果 ──
function reveal(id) {

  // Tarot.getCard(id) 来自 tarot.js，根据id找到对应的牌
  const card = Tarot.getCard(id);
  if (!card) return; 

  if (Math.random() < 0.2) {
    document.getElementById('reject-msg').textContent = "The card refused to talk to you.";
    show('s-reject');
    return;
  }

  // 重置
  const flipInner = document.getElementById('flip-inner');
  flipInner.classList.remove('flipped');

  //填入牌的正面
  const front = document.getElementById('card-front');
  front.innerHTML = '';
  const img = document.createElement('img');
  img.src = card.image;
  img.alt = card.name;
  // 如果图片加载失败，显示文字作为备用
  img.onerror = () => {
    front.innerHTML = `<div class="no-img"><span>${card.roman}</span><span>${card.name}</span></div>`;
  };
  front.appendChild(img);

  // 填入信息
  document.getElementById('r-roman').textContent = card.roman;
  document.getElementById('r-name').textContent = card.name;
  document.getElementById('r-line').textContent = card.line;

  show('s-result');
  setTimeout(() => flipInner.classList.add('flipped'), 150);
}


// ── 函数4：再抽一张 ──
function drawAgain() {
  show('s-pick');
  buildGrid();
}

function dist(a, b) {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
}


// ── 函数6：计算眼睛纵横比 EAR ──
function eyeAspectRatio(lm, indices) {
  const p = indices.map(i => lm[i]); // 取出6个关键点
  const vertical1 = dist(p[1], p[5]); // 上眼皮到下眼皮（左侧）
  const vertical2 = dist(p[2], p[4]); // 上眼皮到下眼皮（右侧）
  const horizontal = dist(p[0], p[3]); // 眼角到眼角
  return (vertical1 + vertical2) / (2.0 * horizontal);
}


// ── 函数7：启动摄像头和眨眼检测 ──
// async 函数：里面可以用 await 等待异步操作完成
async function startCamera() {
  show('s-camera');
  const status = document.getElementById('cam-status');

  // 每次启动前完全重置状态
  blinkCooldown = false;
  cameraActive = false;
  stopCamera(); 

  // 重建 video 元素
  const camWrap = document.querySelector('.cam-wrap');
  const oldVideo = document.getElementById('cam-video');
  const newVideo = document.createElement('video');
  newVideo.id = 'cam-video';
  newVideo.autoplay = true;
  newVideo.muted = true;       
  newVideo.playsInline = true; 
  newVideo.style.cssText = oldVideo.style.cssText;
  camWrap.replaceChild(newVideo, oldVideo);
  const video = newVideo;

  status.textContent = 'Starting camera…';

  try {
    videoStream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = videoStream;
    await video.play();
    status.textContent = 'Loading face detector…';

    // 初始化 MediaPipe FaceMesh
    faceMesh = new FaceMesh({
      locateFile: f => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${f}`
    });

    // 设置检测参数
    faceMesh.setOptions({
      maxNumFaces: 1,          
      refineLandmarks: true,   
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5 
    });
    faceMesh.onResults(results => {

      if (!cameraActive || blinkCooldown) return;

      if (!results.multiFaceLandmarks || results.multiFaceLandmarks.length === 0) return;

      const lm = results.multiFaceLandmarks[0]; // 第一张脸的468个关键点
      const leftEAR  = eyeAspectRatio(lm, LEFT_EYE);
      const rightEAR = eyeAspectRatio(lm, RIGHT_EYE);
      const avgEAR   = (leftEAR + rightEAR) / 2;

      // EAR 低于 0.2 = 眨眼
      if (avgEAR < 0.2) {
        blinkCooldown = true;
        cameraActive = false;
        status.textContent = '✦ Drawing your card…';
        stopCamera();

        setTimeout(() => {
          // Tarot.getRandom() 来自 tarot.js，随机返回一张牌
          const card = Tarot.getRandom();
          reveal(card.id);
        }, 400);
      }
    });

    // 把视频帧送给 FaceMesh 检测
    mpCamera = new Camera(video, {
      onFrame: async () => {
        if (faceMesh && cameraActive) await faceMesh.send({ image: video });
      },
      width: 640,
      height: 480
    });
    await mpCamera.start();
    cameraActive = true;
    status.textContent = 'Blink to draw your card 👁';

  } catch (err) {
    // 摄像头无法访问时的提示
    status.textContent = 'Camera unavailable — please draw manually';
    console.warn(err);
  }
}


// ── 函数8：停止摄像头 ──
function stopCamera() {
  cameraActive = false;

  if (mpCamera) { mpCamera.stop(); mpCamera = null; }

  if (videoStream) {
    videoStream.getTracks().forEach(t => t.stop());
    videoStream = null;
  }

  faceMesh = null;
}
