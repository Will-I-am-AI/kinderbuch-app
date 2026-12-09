export function startGoldGame(canvas, options = {}) {
  const width = 360;
  const height = 520;
  const drill = Math.max(20, Number(options.drill) || 26);
  const level = Math.max(1, Number(options.level) || 1);
  const context = canvas.getContext("2d", { alpha: false });
  const sandCanvas = document.createElement("canvas");
  const sand = sandCanvas.getContext("2d", { willReadFrequently: true });
  canvas.width = sandCanvas.width = width;
  canvas.height = sandCanvas.height = height;

  const rocks = [
    { x: 28, y: 205, width: 92, height: 22 },
    { x: 240, y: 265, width: 88, height: 22 },
    ...(level > 1 ? [{ x: 132, y: 340, width: 96, height: 20 }] : [])
  ];
  const ballColors = options.rainbow ? ["#ff6f7d", "#ffca3a", "#7ee081", "#5cc8ff", "#a98cff", "#ff8fd1"] : Array(6).fill("#ffd84f");
  const balls = ballColors.map((color, index) => ({ x: 80 + index * 40, y: 38 - (index % 2) * 12, radius: 8, vx: 0, vy: 0, color, collected: false }));
  let collected = 0;
  let digging = false;
  let previous = null;
  let animation = 0;
  let completed = false;

  sand.fillStyle = "#d9b469";
  sand.fillRect(0, 76, width, 374);
  sand.fillStyle = "rgba(255,244,183,.22)";
  for (let y = 86; y < 450; y += 18) sand.fillRect(0, y, width, 2);
  sand.clearRect(118, 410, 124, 80);

  const point = (event) => {
    const rect = canvas.getBoundingClientRect();
    return { x: (event.clientX - rect.left) * width / rect.width, y: (event.clientY - rect.top) * height / rect.height };
  };
  const erase = (from, to) => {
    sand.save();
    sand.globalCompositeOperation = "destination-out";
    sand.lineCap = "round";
    sand.lineJoin = "round";
    sand.lineWidth = drill * 2;
    sand.beginPath();
    sand.moveTo(from.x, from.y);
    sand.lineTo(to.x, to.y);
    sand.stroke();
    sand.restore();
  };
  const insideRock = (x, y) => rocks.some((rock) => x >= rock.x && x <= rock.x + rock.width && y >= rock.y && y <= rock.y + rock.height);
  const solid = (x, y) => {
    if (x < 0 || x >= width || y < 0) return true;
    if (y >= height) return false;
    if (insideRock(x, y)) return true;
    return sand.getImageData(Math.round(x), Math.round(y), 1, 1).data[3] > 45;
  };

  const pointerDown = (event) => {
    digging = true;
    previous = point(event);
    erase(previous, previous);
    canvas.setPointerCapture?.(event.pointerId);
    event.preventDefault();
  };
  const pointerMove = (event) => {
    if (!digging) return;
    const current = point(event);
    erase(previous, current);
    previous = current;
    event.preventDefault();
  };
  const pointerUp = () => { digging = false; previous = null; };
  canvas.addEventListener("pointerdown", pointerDown);
  canvas.addEventListener("pointermove", pointerMove);
  canvas.addEventListener("pointerup", pointerUp);
  canvas.addEventListener("pointercancel", pointerUp);

  const updateBall = (ball) => {
    if (ball.collected) return;
    ball.vy = Math.min(5.2, ball.vy + 0.16);
    ball.vx *= 0.985;
    const nextX = Math.max(ball.radius, Math.min(width - ball.radius, ball.x + ball.vx));
    const nextY = ball.y + ball.vy;
    if (!solid(nextX, nextY + ball.radius)) {
      ball.x = nextX;
      ball.y = nextY;
    } else {
      const leftOpen = !solid(nextX - ball.radius - 2, nextY + ball.radius + 2);
      const rightOpen = !solid(nextX + ball.radius + 2, nextY + ball.radius + 2);
      if (leftOpen !== rightOpen) {
        ball.vx += leftOpen ? -0.18 : 0.18;
        ball.x += leftOpen ? -1.15 : 1.15;
        ball.y += 0.25;
      } else {
        ball.vx += (Math.random() - 0.5) * 0.05;
      }
      ball.vy = 0;
    }
    if (ball.y > 424 && ball.x > 118 && ball.x < 242) {
      ball.collected = true;
      collected += 1;
      options.onProgress?.(collected, balls.length);
      if (collected === balls.length && !completed) {
        completed = true;
        options.onComplete?.(collected);
      }
    } else if (ball.y > height + 20) {
      ball.x = 80 + Math.random() * 200;
      ball.y = 25;
      ball.vx = 0;
      ball.vy = 0;
    }
  };

  const roundedRect = (ctx, x, y, w, h, radius) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fill();
  };
  const draw = () => {
    const sky = context.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, "#173a68");
    sky.addColorStop(1, "#061a34");
    context.fillStyle = sky;
    context.fillRect(0, 0, width, height);
    context.fillStyle = "rgba(255,255,255,.72)";
    for (let i = 0; i < 18; i += 1) context.fillRect((i * 47) % width, 18 + (i * 29) % 70, 2, 2);
    context.drawImage(sandCanvas, 0, 0);
    rocks.forEach((rock) => {
      context.fillStyle = "#4d5364";
      roundedRect(context, rock.x, rock.y, rock.width, rock.height, 9);
      context.fillStyle = "#737b8f";
      context.fillRect(rock.x + 10, rock.y + 5, rock.width - 22, 3);
    });
    context.fillStyle = "#efad25";
    roundedRect(context, 118, 452, 124, 44, 8);
    context.fillStyle = "#20304b";
    context.fillRect(134, 462, 92, 22);
    context.fillStyle = "#f6d05a";
    context.font = "bold 13px Trebuchet MS";
    context.fillText("KUGEL-LKW", 137, 478);
    context.fillStyle = "#17243a";
    context.beginPath(); context.arc(143, 499, 12, 0, Math.PI * 2); context.fill();
    context.beginPath(); context.arc(217, 499, 12, 0, Math.PI * 2); context.fill();
    balls.forEach((ball) => {
      if (ball.collected) return;
      const shine = context.createRadialGradient(ball.x - 3, ball.y - 4, 1, ball.x, ball.y, ball.radius);
      shine.addColorStop(0, "#fffbd0");
      shine.addColorStop(0.35, ball.color);
      shine.addColorStop(1, "#a96800");
      context.fillStyle = shine;
      context.beginPath(); context.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2); context.fill();
    });
    if (completed) {
      context.fillStyle = "rgba(4,20,43,.78)";
      roundedRect(context, 38, 182, 284, 92, 18);
      context.fillStyle = "#ffe178";
      context.textAlign = "center";
      context.font = "bold 25px Trebuchet MS";
      context.fillText("LKW gefüllt!", width / 2, 220);
      context.fillStyle = "#fff";
      context.font = "16px Trebuchet MS";
      context.fillText("Nächstes Level ist frei.", width / 2, 250);
      context.textAlign = "start";
    }
  };
  const frame = () => {
    balls.forEach(updateBall);
    draw();
    animation = requestAnimationFrame(frame);
  };
  options.onProgress?.(0, balls.length);
  frame();

  return () => {
    cancelAnimationFrame(animation);
    canvas.removeEventListener("pointerdown", pointerDown);
    canvas.removeEventListener("pointermove", pointerMove);
    canvas.removeEventListener("pointerup", pointerUp);
    canvas.removeEventListener("pointercancel", pointerUp);
  };
}

