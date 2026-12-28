// Looping animations for the timeline, drawn on a 640x360 canvas.
// Each scene gets p, the position in the loop from 0 to 1, and must look the same at 0 and 1.
// Rebuild the videos with: node scripts/make-videos.mjs
/* global window */
(() => {
  const W = 640;
  const H = 360;
  const TAU = Math.PI * 2;
  let g;

  const ease = (t) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));
  const wave = (p, turns = 1, shift = 0) => Math.sin(p * TAU * turns + shift);
  const loop = (p, shift = 0) => (p + shift) % 1;

  function background(p, base, glows) {
    g.fillStyle = base;
    g.fillRect(0, 0, W, H);
    glows.forEach((color, i) => {
      const x = W * (0.25 + 0.5 * i) + 110 * wave(p, 1, i * 2.1);
      const y = H * (i % 2 ? 0.7 : 0.3) + 70 * wave(p, 1, i * 2.1 + 1.6);
      const glow = g.createRadialGradient(x, y, 0, x, y, 330);
      glow.addColorStop(0, color + 'aa');
      glow.addColorStop(1, color + '00');
      g.fillStyle = glow;
      g.fillRect(0, 0, W, H);
    });
    g.strokeStyle = '#ffffff10';
    g.lineWidth = 1;
    for (let x = 0; x <= W; x += 32) line(x, 0, x, H);
    for (let y = 0; y <= H; y += 32) line(0, y, W, y);
  }

  function line(x1, y1, x2, y2, color, width) {
    if (color) g.strokeStyle = color;
    if (width) g.lineWidth = width;
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.stroke();
  }

  function box(x, y, w, h, r, fill, stroke) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    if (stroke) {
      g.strokeStyle = stroke;
      g.lineWidth = 2;
      g.stroke();
    }
  }

  const glass = (x, y, w, h, r = 16) => box(x, y, w, h, r, '#ffffff16', '#ffffff40');

  function dot(x, y, r, color, glow = 14) {
    g.save();
    g.shadowColor = color;
    g.shadowBlur = glow;
    g.fillStyle = color;
    g.beginPath();
    g.arc(x, y, r, 0, TAU);
    g.fill();
    g.restore();
  }

  function text(value, x, y, size = 16, color = '#fff', align = 'left', weight = 700) {
    g.font = `${weight} ${size}px Archivo, sans-serif`;
    g.textAlign = align;
    g.textBaseline = 'middle';
    g.fillStyle = color;
    g.fillText(value, x, y);
  }

  function title(name, caption) {
    text(name.toUpperCase(), 28, 36, 28, '#fff', 'left', 900);
    text(caption, 28, 64, 14, '#ffffffbb', 'left', 500);
  }

  // Dots travelling along a straight path.
  function flow(p, from, to, color, count = 3, shift = 0) {
    for (let i = 0; i < count; i += 1) {
      const t = loop(p * 2, i / count + shift);
      dot(from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t, 4, color);
    }
  }

  function parcel(x, y, s, color) {
    box(x - s / 2, y - s / 2, s, s, 4, color);
    g.fillStyle = '#00000033';
    g.fillRect(x - 3, y - s / 2, 6, s);
  }

  function card(x, y, w, h, label, color, active) {
    glass(x, y, w, h, 12);
    if (active) box(x, y, w, h, 12, color + '40', color);
    text(label, x + w / 2, y + h / 2, 14, '#fff', 'center');
  }

  const scenes = {
    zippee(p) {
      background(p, '#0b1026', ['#ff7a18', '#4361ee']);
      title('Zippee', 'Courier integration · one booking, no duplicates');
      const hubs = [[90, 250], [250, 140], [420, 260], [560, 150]];
      g.setLineDash([8, 8]);
      g.lineDashOffset = -p * 160;
      hubs.slice(1).forEach((hub, i) => line(...hubs[i], ...hub, '#ffffff55', 3));
      g.setLineDash([]);
      hubs.forEach(([x, y], i) => {
        glass(x - 36, y - 26, 72, 52, 14);
        dot(x, y - 8, 6, i % 2 ? '#4cc9f0' : '#ffb703');
        text(['Seller', 'Hub', 'Spoke', 'Door'][i], x, y + 12, 12, '#fff', 'center');
      });
      for (let i = 0; i < 3; i += 1) {
        const t = loop(p, i / 3) * 3;
        const leg = Math.floor(t);
        const k = ease(t - leg);
        const [a, b] = [hubs[leg], hubs[leg + 1]];
        parcel(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - 46 - 18 * Math.sin(k * Math.PI), 26, ['#ffb703', '#ff5d8f', '#80ed99'][i]);
      }
    },

    czentrix(p) {
      background(p, '#160a2b', ['#9d4edd', '#00b4d8']);
      title('C-Zentrix', 'VoiceBot · 80,000+ event packets a day');
      for (let i = 0; i < 44; i += 1) {
        const h = 14 + 70 * Math.abs(wave(p, 2, i * 0.42) * wave(p, 1, i * 0.17));
        box(54 + i * 12.2, 185 - h / 2, 7, h, 4, i % 2 ? '#c77dff' : '#48cae4');
      }
      ['Speech to text', 'LLM', 'Text to speech'].forEach((label, i) => {
        card(48 + i * 195, 236, 155, 48, label, '#c77dff', Math.floor(p * 6) % 3 === i);
        if (i < 2) flow(p, [203 + i * 195, 260], [243 + i * 195, 260], '#fff', 2);
      });
    },

    spinny(p) {
      background(p, '#04211f', ['#2ec4b6', '#ff9f1c']);
      title('Spinny', 'Real-time change data capture pipeline');
      const stages = ['MongoDB', 'Debezium', 'Kafka', 'PySpark', 'S3'];
      stages.forEach((label, i) => {
        const x = 34 + i * 120;
        const y = 180 + 14 * wave(p, 1, i);
        card(x, y, 92, 70, label, '#2ec4b6', Math.floor(p * 10) % 5 === i);
        if (i < 4) flow(p, [x + 92, y + 35], [x + 120, 215 + 14 * wave(p, 1, i + 1)], '#ffbf69', 2, i * 0.1);
      });
      for (let i = 0; i < 16; i += 1) {
        const t = loop(p, i / 16);
        box(34 + t * 570, 300 + 6 * wave(t, 4), 18, 8, 4, i % 3 ? '#2ec4b6' : '#ff9f1c');
      }
    },

    btech(p) {
      background(p, '#06281b', ['#40916c', '#ffd166']);
      title('B.Tech', 'Computer Science and Engineering · CGPA 8.5/10');
      ['{ }', '</>', '01', 'fn', '∑', '[ ]'].forEach((symbol, i) => {
        const t = loop(p, i / 6);
        g.globalAlpha = Math.sin(t * Math.PI);
        text(symbol, 80 + i * 96, 330 - t * 230, 26, '#b7e4c7', 'center');
        g.globalAlpha = 1;
      });
      const y = 182 + 12 * wave(p);
      g.save();
      g.translate(320, y);
      g.rotate(0.05 * wave(p, 1, 1));
      g.fillStyle = '#ffd166';
      g.beginPath();
      g.moveTo(-70, 14);
      g.quadraticCurveTo(0, 96, 70, 14);
      g.lineTo(70, -2);
      g.lineTo(-70, -2);
      g.fill();
      g.fillStyle = '#95d5b2';
      g.beginPath();
      g.moveTo(0, -62);
      g.lineTo(138, -8);
      g.lineTo(0, 46);
      g.lineTo(-138, -8);
      g.fill();
      line(0, -8, 104, 8, '#ffd166', 4);
      line(104, 8, 104 + 8 * wave(p, 2), 66, '#ffd166', 4);
      dot(104 + 8 * wave(p, 2), 70, 8, '#ffd166');
      g.restore();
    },

    rabbitmq(p) {
      background(p, '#231106', ['#ff6b00', '#ff006e']);
      title('RabbitMQ Streams', 'A beginner-friendly guide on Medium');
      card(30, 160, 100, 70, 'Producer', '#ff6b00', true);
      glass(180, 150, 280, 90);
      for (let i = 0; i < 7; i += 1) {
        const x = 192 + loop(p, i / 7) * 232;
        box(x, 170, 24, 50, 6, i % 2 ? '#ff9e00' : '#ff5c8a');
      }
      text('append-only stream', 320, 262, 13, '#ffffffaa', 'center', 500);
      flow(p, [130, 195], [180, 195], '#ffd6a5');
      ['Consumer A', 'Consumer B'].forEach((label, i) => {
        card(510, 118 + i * 104, 108, 54, label, '#ff006e', Math.floor(p * 8) % 2 === i);
        flow(p, [460, 195], [510, 145 + i * 104], '#ffd6a5', 3, i * 0.17);
      });
    },

    kafka(p) {
      background(p, '#08121f', ['#3a86ff', '#8338ec']);
      title('Apache Kafka', 'Core concepts, setup and a Python demo');
      [0, 1, 2].forEach((row) => {
        const y = 112 + row * 70;
        text(`partition ${row}`, 40, y + 22, 13, '#ffffffaa', 'left', 500);
        glass(132, y, 470, 46, 10);
        for (let i = 0; i < 9; i += 1) {
          const x = 140 + loop(p, i / 9 + row * 0.04) * 420;
          box(x, y + 8, 34, 30, 6, ['#3a86ff', '#8338ec', '#ff006e'][row]);
        }
        const offset = 140 + loop(p, row * 0.31) * 450;
        line(offset, y - 8, offset, y + 54, '#ffbe0b', 3);
        dot(offset, y - 8, 5, '#ffbe0b');
      });
      text('consumer offsets', 602, 330, 13, '#ffbe0b', 'right');
    },

    inboxclust(p) {
      background(p, '#0d1b2a', ['#1982c4', '#ff595e']);
      title('InboxClust', 'Clusters mail, filters spam, alerts on Telegram');
      const groups = [[150, 210, '#ffca3a'], [320, 250, '#8ac926'], [490, 200, '#ff595e']];
      const gather = ease(Math.min(1, 1.6 * Math.sin(p * Math.PI)));
      for (let i = 0; i < 42; i += 1) {
        const [cx, cy, color] = groups[i % 3];
        const scattered = [60 + ((i * 97) % 520), 100 + ((i * 61) % 230)];
        const a = i * 2.4 + p * TAU;
        const r = 14 + (i % 14) * 4;
        dot(scattered[0] + (cx + r * Math.cos(a) - scattered[0]) * gather, scattered[1] + (cy + r * Math.sin(a) - scattered[1]) * gather, 5, color);
      }
      groups.forEach(([x, y, color], i) => {
        g.globalAlpha = gather;
        box(x - 24, y - 17, 48, 34, 5, '#fff');
        line(x - 24, y - 14, x, y + 3, color, 4);
        line(x, y + 3, x + 24, y - 14);
        text(['Career', 'Updates', 'Spam'][i], x, y + 80, 14, '#fff', 'center');
        g.globalAlpha = 1;
      });
    },

    cerberus(p) {
      background(p, '#1a0b14', ['#e63946', '#ff9f1c']);
      title('Cerberus', 'Policy-as-code access requests · Go, GraphQL, OPA');
      const phase = Math.floor(p * 3);
      card(36, 180, 130, 54, 'Request', '#3a86ff', phase === 0);
      card(474, 180, 130, 54, phase === 2 ? 'Approved ✓' : 'Review', '#06d6a0', phase === 2);
      flow(p, [166, 207], [258, 207], '#ffd166');
      flow(p, [382, 207], [474, 207], '#ffd166');
      for (let i = 0; i < 3; i += 1) {
        const t = loop(p, i / 3);
        g.globalAlpha = 1 - t;
        g.strokeStyle = '#ffd166';
        g.lineWidth = 3;
        g.beginPath();
        g.arc(320, 206, 60 + t * 80, 0, TAU);
        g.stroke();
        g.globalAlpha = 1;
      }
      g.fillStyle = '#e63946';
      g.beginPath();
      g.moveTo(320, 122);
      g.lineTo(382, 144);
      g.bezierCurveTo(382, 228, 358, 268, 320, 290);
      g.bezierCurveTo(282, 268, 258, 228, 258, 144);
      g.fill();
      dot(320, 190, 18, '#1a0b14', 0);
      box(312, 196, 16, 40, 4, '#1a0b14');
      text('RBAC · department · audit log', 320, 328, 14, '#ffffffbb', 'center', 500);
    },

    helix(p) {
      background(p, '#032b30', ['#00b4d8', '#ffd60a']);
      title('Helix', 'Bid documents to cited, structured fields');
      box(44, 92, 210, 250, 12, '#f8fbfc');
      for (let i = 0; i < 13; i += 1) box(62, 110 + i * 17, [170, 140, 176, 120, 160][i % 5], 6, 3, '#b8c9cf');
      const scan = 100 + 224 * (0.5 - 0.5 * Math.cos(p * TAU));
      box(52, scan, 194, 14, 5, '#ffd60a99');
      ['Due date', 'Bid number', 'Product spec', 'Addendum'].forEach((label, i) => {
        const k = ease((p * 1.25 - i * 0.18) * 5) * ease((1 - p) * 8);
        g.globalAlpha = k;
        const x = 340 + (1 - k) * 60;
        glass(x, 100 + i * 60, 250, 46, 10);
        box(x, 100 + i * 60, 6, 46, 3, ['#ffd60a', '#ff5d8f', '#4cc9f0', '#80ed99'][i]);
        text(label, x + 22, 123 + i * 60, 15);
        text('cited ✓', x + 232, 123 + i * 60, 12, '#80ed99', 'right');
        g.globalAlpha = 1;
      });
      flow(p, [254, 220], [340, 220], '#ffd60a');
    },

    aceso(p) {
      background(p, '#1c1147', ['#7b2ff7', '#00d4a0']);
      title('Aceso', 'Triage chat that books the right department');
      const bubbles = [['What is bothering you?', 40, '#ffffff', '#2b2250'], ['My knee hurts when I climb', 300, '#7b2ff7', '#fff'], ['Orthopaedics. Book a slot?', 40, '#00d4a0', '#06281f']];
      bubbles.forEach(([label, x, fill, ink], i) => {
        const k = ease((p - 0.06 - i * 0.22) * 9) * ease((1 - p) * 10);
        g.globalAlpha = k;
        box(x, 96 + i * 62 + (1 - k) * 24, 300, 46, 23, fill);
        text(label, x + 24, 119 + i * 62 + (1 - k) * 24, 16, ink);
        g.globalAlpha = 1;
      });
      g.strokeStyle = '#ff4d6d';
      g.lineWidth = 4;
      g.beginPath();
      for (let x = 0; x <= W; x += 4) {
        const t = loop(x / 220 - p * 2 + 4);
        const spike = t > 0.4 && t < 0.6 ? Math.sin((t - 0.4) * 5 * TAU) * 30 : 0;
        const y = 312 - spike;
        if (x) g.lineTo(x, y);
        else g.moveTo(x, y);
      }
      g.stroke();
    },

    novato(p) {
      background(p, '#0c1440', ['#5b3df5', '#00c2a8']);
      title('Novato', 'Phone-number checkout demo with A/B experiments');
      glass(40, 100, 250, 230);
      text('Checkout', 62, 128, 18);
      box(62, 148, 206, 36, 8, '#060b24');
      text('+91 ••••• •••••', 76, 166, 14, '#9fb0ff', 'left', 500);
      for (let i = 0; i < 4; i += 1) {
        box(62 + i * 53, 198, 46, 46, 10, '#060b24', p > 0.15 + i * 0.1 ? '#4dd4ac' : '#ffffff30');
        if (p > 0.15 + i * 0.1) dot(85 + i * 53, 221, 6, '#4dd4ac');
      }
      const paid = p > 0.65;
      box(62, 266, 206, 42, 21, paid ? '#4dd4ac' : '#5b3df5');
      text(paid ? 'Order placed ✓' : 'Pay now', 165, 287, 16, paid ? '#06281f' : '#fff', 'center');
      glass(330, 100, 270, 230);
      text('A/B experiment', 352, 128, 18);
      [0, 1, 2, 3].forEach((i) => {
        const h = 40 + 100 * (0.5 + 0.5 * wave(p, 1, i * 1.3));
        box(356 + i * 58, 308 - h, 38, h, 8, i % 2 ? '#4dd4ac' : '#8b7bff');
      });
    },
  };

  // The three evaluation cards share one scene: two answers compared and scored.
  const evaluation = (name, colors) => (p) => {
    background(p, '#170533', colors);
    title(name, 'AI task evaluator · subject matter expert');
    const winner = p > 0.55 ? 1 : 0;
    ['Response A', 'Response B'].forEach((label, i) => {
      const x = 40 + i * 290;
      const chosen = p > 0.25 && i === winner;
      glass(x, 100, 270, 200);
      if (chosen) box(x, 100, 270, 200, 16, '#80ffdb22', '#80ffdb');
      text(label, x + 22, 128, 16);
      for (let row = 0; row < 5; row += 1) {
        const k = ease((p * 3 - row * 0.2 - i * 0.1) * 2) * ease((1 - p) * 8);
        box(x + 22, 150 + row * 22, [220, 180, 226, 150, 196][(row + i * 2) % 5] * k, 8, 4, '#ffffff66');
      }
      for (let star = 0; star < 5; star += 1) {
        const lit = star < (i ? 4 : 3) && p > 0.3 + star * 0.07 && p < 0.94;
        dot(x + 34 + star * 28, 274, 8, lit ? '#ffd166' : '#ffffff30', lit ? 14 : 0);
      }
    });
    text('accuracy · reasoning · instructions', 320, 332, 14, '#ffffffbb', 'center', 500);
  };
  scenes.outlier = evaluation('Outlier', ['#c77dff', '#4361ee']);
  scenes.alignerr = evaluation('Alignerr', ['#ff5d8f', '#7209b7']);
  scenes.peaktalent = evaluation('Peak Talent AI', ['#00d4a0', '#7b2ff7']);

  window.scenes = scenes;
  window.draw = (context, name, p) => {
    g = context;
    scenes[name](p);
  };
})();
