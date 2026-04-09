<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Head-Controlled Space Survival</title>
  <style>
    :root {
      --bg: #070b1a;
      --panel: #0f162e;
      --accent: #5cf0ff;
      --accent-2: #ff6f61;
      --text: #e6f1ff;
      --muted: #7f8aa9;
      --success: #7dffb3;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: "Segoe UI", sans-serif;
      background: radial-gradient(circle at 20% 20%, #102040 0%, #070b1a 45%, #040710 100%);
      color: var(--text);
      min-height: 100vh;
      overflow: hidden;
    }
    .frame {
      width: 100vw;
      height: 100vh;
      display: flex;
      flex-direction: column;
      background: linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01));
      border: none;
      box-shadow: none;
      border-radius: 0;
      overflow: hidden;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 20px;
      background: rgba(255,255,255,0.03);
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .badge {
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(92, 240, 255, 0.1);
      color: var(--accent);
      border: 1px solid rgba(92, 240, 255, 0.25);
      font-size: 12px;
      letter-spacing: 0.5px;
    }
    .board {
      position: relative;
      flex: 1;
      min-height: 0;
      background: #030712;
      overflow: hidden;
    }
    canvas { display: block; width: 100%; height: 100%; background: transparent; }
    #hud {
      position: absolute;
      top: 12px;
      left: 12px;
      display: flex;
      gap: 8px;
      font-weight: 600;
      text-shadow: 0 2px 6px rgba(0,0,0,0.5);
    }
    #hud span { padding: 6px 10px; border-radius: 10px; background: rgba(0,0,0,0.35); border: 1px solid rgba(255,255,255,0.1); }
    #statusBar {
      position: absolute;
      bottom: 12px;
      left: 12px;
      right: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: rgba(0,0,0,0.35);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 12px;
      padding: 10px 12px;
      font-size: 13px;
      color: var(--muted);
    }
    #startOverlay, #gameOverOverlay {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      background: rgba(3,7,18,0.75);
      backdrop-filter: blur(4px);
      color: var(--text);
    }
    .card {
      background: rgba(15,22,46,0.9);
      border: 1px solid rgba(92,240,255,0.2);
      border-radius: 14px;
      padding: 22px;
      text-align: center;
      max-width: 320px;
      box-shadow: 0 14px 38px rgba(0,0,0,0.45);
    }
    .card h1 { margin: 0 0 12px; font-size: 20px; letter-spacing: 0.6px; }
    .card p { margin: 8px 0; color: var(--muted); font-size: 14px; }
    button {
      background: linear-gradient(120deg, #5cf0ff, #7dffb3);
      border: none;
      color: #0b0f1f;
      padding: 12px 16px;
      border-radius: 12px;
      font-weight: 700;
      letter-spacing: 0.4px;
      cursor: pointer;
      box-shadow: 0 10px 25px rgba(92,240,255,0.35);
      transition: transform 0.15s ease, box-shadow 0.15s ease;
      width: 100%;
      margin-top: 10px;
    }
    button:hover { transform: translateY(-1px); box-shadow: 0 12px 30px rgba(92,240,255,0.45); }
    button:active { transform: translateY(0); }
    #videoFeed { display: none; }
  </style>
  <!-- MediaPipe FaceMesh -->
  <script src="https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/face_mesh.js" crossorigin="anonymous"></script>
  <script src="https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js" crossorigin="anonymous"></script>
</head>
<body>
  <div class="frame">
    <div class="header">
      <div>
        <div class="badge">Head-Tracked Prototype</div>
        <div style="margin-top:6px; color: var(--muted); font-size: 13px;">Move your head to dodge incoming asteroids.</div>
      </div>
      <div class="badge" id="trackStatus">Waiting for camera...</div>
    </div>

    <div class="board" id="gameBoard">
      <canvas id="gameCanvas"></canvas>
      <div id="hud">
        <span id="score">Score: 0</span>
        <span id="lives">Lives: 3</span>
        <span id="level">Level: 1</span>
        <span id="power">Power: none</span>
      </div>
      <div id="statusBar">
        <div id="calibration">Center your head and press Start.</div>
        <div id="fps">FPS: --</div>
      </div>

      <div id="startOverlay">
        <div class="card">
          <h1>Space Dodge</h1>
          <p>Allow camera access. Keep your head visible. Move left/right/up/down to control the ship.</p>
          <button id="startBtn">Start</button>
        </div>
      </div>

      <div id="gameOverOverlay" style="display:none;">
        <div class="card">
          <h1>Game Over</h1>
          <p id="finalScore">Score: 0</p>
          <button id="restartBtn">Restart</button>
        </div>
      </div>

      <video id="videoFeed" playsinline></video>
    </div>
  </div>

  <script src="./main.js"></script>
</body>
</html>
