// 16-bit Retro Pixel-Art Character, Angry Mode, Police Arrest & Long Queue Renderer

(function () {
  function pxRect(ctx, x, y, w, h, color, scale) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x * scale), Math.round(y * scale), Math.round(w * scale), Math.round(h * scale));
  }

  /**
   * mood: 'neutral' | 'happy' | 'angry' | 'furious' | 'arrested'
   */
  function drawPortrait(canvas, app, mood = 'neutral') {
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Background booth glass
    ctx.fillStyle = mood === 'furious' ? '#4B2828' : mood === 'arrested' ? '#1E2D45' : '#38463C';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    for (let x = 0; x < W; x += 24) {
      ctx.fillRect(x, 0, 2, H);
    }

    // Counter ledge at bottom
    ctx.fillStyle = '#242925';
    ctx.fillRect(0, H - 24, W, 24);
    ctx.fillStyle = '#4E5C52';
    ctx.fillRect(0, H - 26, W, 3);

    if (!app) return;

    const s = 6;
    const ox = 2;
    const oy = 3;

    // --- SHOULDERS / OUTFIT ---
    pxRect(ctx, ox + 6, oy + 22, 24, 11, '#141715', s);
    pxRect(ctx, ox + 7, oy + 23, 22, 10, app.outfitColor, s);

    if (app.outfit === 'suit') {
      pxRect(ctx, ox + 15, oy + 23, 6, 9, '#EFECE2', s);
      pxRect(ctx, ox + 17, oy + 24, 2, 8, app.outfitAccent || '#8F2227', s);
      pxRect(ctx, ox + 13, oy + 23, 2, 7, '#1B1F1D', s);
      pxRect(ctx, ox + 21, oy + 23, 2, 7, '#1B1F1D', s);
    } else if (app.outfit === 'bisht') {
      pxRect(ctx, ox + 14, oy + 23, 8, 10, '#E8DFC8', s);
      pxRect(ctx, ox + 13, oy + 23, 1, 10, '#D4A537', s);
      pxRect(ctx, ox + 22, oy + 23, 1, 10, '#D4A537', s);
    } else if (app.outfit === 'coat') {
      pxRect(ctx, ox + 15, oy + 23, 6, 10, app.outfitAccent || '#D9CBB0', s);
    } else {
      pxRect(ctx, ox + 15, oy + 23, 6, 3, app.outfitAccent || '#DDD5C0', s);
    }

    // --- NECK ---
    pxRect(ctx, ox + 15, oy + 19, 6, 5, app.skinDark, s);
    pxRect(ctx, ox + 16, oy + 20, 4, 3, app.skin, s);

    // --- HEADWEAR BACK ---
    if (app.headwear === 'shemagh') {
      pxRect(ctx, ox + 9, oy + 7, 18, 17, '#ECE6D8', s);
      const chk = app.outfitAccent || '#9E2A2B';
      for (let yy = 9; yy <= 21; yy += 3) {
        pxRect(ctx, ox + 10, oy + yy, 2, 1, chk, s);
        pxRect(ctx, ox + 24, oy + yy, 2, 1, chk, s);
      }
    } else if (app.headwear === 'hijab') {
      const hc = app.outfitAccent || '#3D5A80';
      pxRect(ctx, ox + 9, oy + 5, 18, 20, '#141715', s);
      pxRect(ctx, ox + 10, oy + 6, 16, 19, hc, s);
    }

    // --- HEAD BASE ---
    pxRect(ctx, ox + 11, oy + 7, 14, 14, '#141715', s);
    pxRect(ctx, ox + 12, oy + 8, 12, 12, app.skin, s);
    pxRect(ctx, ox + 12, oy + 18, 12, 2, app.skinDark, s);

    // Furious red cheeks blush!
    if (mood === 'furious') {
      pxRect(ctx, ox + 12, oy + 14, 3, 2, 'rgba(220, 38, 38, 0.55)', s);
      pxRect(ctx, ox + 21, oy + 14, 3, 2, 'rgba(220, 38, 38, 0.55)', s);
      // Angry pixel vein mark on forehead
      pxRect(ctx, ox + 22, oy + 9, 2, 1, '#DC2626', s);
      pxRect(ctx, ox + 23, oy + 10, 1, 2, '#DC2626', s);
    }

    if (app.headwear !== 'hijab' && app.headwear !== 'shemagh') {
      pxRect(ctx, ox + 11, oy + 12, 1, 3, app.skinDark, s);
      pxRect(ctx, ox + 24, oy + 12, 1, 3, app.skinDark, s);
    }

    // --- HAIR / HEADWEAR TOP ---
    if (app.headwear === 'shemagh') {
      pxRect(ctx, ox + 10, oy + 5, 16, 4, '#F4EFE4', s);
      pxRect(ctx, ox + 11, oy + 5, 14, 2, '#141615', s);
      pxRect(ctx, ox + 12, oy + 6, 12, 1, '#2D302E', s);
    } else if (app.headwear === 'hijab') {
      pxRect(ctx, ox + 11, oy + 6, 14, 3, app.outfitAccent || '#3D5A80', s);
    } else if (app.headwear === 'sidara') {
      pxRect(ctx, ox + 11, oy + 4, 14, 5, '#1D1E1E', s);
      pxRect(ctx, ox + 13, oy + 5, 10, 2, '#343636', s);
    } else if (app.headwear === 'cap') {
      pxRect(ctx, ox + 11, oy + 5, 14, 3, app.outfitAccent || '#2D4F6C', s);
      pxRect(ctx, ox + 10, oy + 7, 17, 1, '#1A2D3E', s);
    } else if (app.hairStyle === 'curly') {
      pxRect(ctx, ox + 10, oy + 5, 16, 4, app.hairColor, s);
      pxRect(ctx, ox + 10, oy + 8, 2, 4, app.hairColor, s);
      pxRect(ctx, ox + 24, oy + 8, 2, 4, app.hairColor, s);
    } else if (app.hairStyle === 'bald') {
      pxRect(ctx, ox + 11, oy + 9, 1, 3, app.hairColor, s);
      pxRect(ctx, ox + 24, oy + 9, 1, 3, app.hairColor, s);
      pxRect(ctx, ox + 15, oy + 8, 3, 1, '#FFF3DF', s);
    } else {
      pxRect(ctx, ox + 11, oy + 6, 14, 3, app.hairColor, s);
      pxRect(ctx, ox + 11, oy + 9, 2, 3, app.hairColor, s);
      pxRect(ctx, ox + 23, oy + 9, 2, 3, app.hairColor, s);
    }

    // --- EYEBROWS & EYES ---
    const isMad = mood === 'angry' || mood === 'furious';
    const browY = isMad ? oy + 12 : oy + 11;
    pxRect(ctx, ox + 14, browY, 3, 1, app.hairColor || '#1C1B1A', s);
    pxRect(ctx, ox + 19, browY, 3, 1, app.hairColor || '#1C1B1A', s);
    if (isMad) {
      pxRect(ctx, ox + 16, oy + 13, 1, 1, '#1A1A1A', s);
      pxRect(ctx, ox + 19, oy + 13, 1, 1, '#1A1A1A', s);
    }

    pxRect(ctx, ox + 14, oy + 13, 2, 2, '#FFFFFF', s);
    pxRect(ctx, ox + 20, oy + 13, 2, 2, '#FFFFFF', s);
    pxRect(ctx, ox + 15, oy + 13, 1, 2, '#141414', s);
    pxRect(ctx, ox + 20, oy + 13, 1, 2, '#141414', s);

    if (app.glasses === 'round' || app.glasses === 'rect') {
      const gc = '#191B1A';
      pxRect(ctx, ox + 13, oy + 12, 4, 1, gc, s); pxRect(ctx, ox + 13, oy + 15, 4, 1, gc, s);
      pxRect(ctx, ox + 13, oy + 12, 1, 4, gc, s); pxRect(ctx, ox + 16, oy + 12, 1, 4, gc, s);
      pxRect(ctx, ox + 17, oy + 13, 2, 1, gc, s);
      pxRect(ctx, ox + 19, oy + 12, 4, 1, gc, s); pxRect(ctx, ox + 19, oy + 15, 4, 1, gc, s);
      pxRect(ctx, ox + 19, oy + 12, 1, 4, gc, s); pxRect(ctx, ox + 22, oy + 12, 1, 4, gc, s);
    }

    pxRect(ctx, ox + 17, oy + 14, 2, 2, app.skinDark, s);

    if (app.facialHair === 'beard') {
      pxRect(ctx, ox + 12, oy + 16, 12, 4, app.hairColor, s);
      pxRect(ctx, ox + 14, oy + 19, 8, 2, app.hairColor, s);
    } else if (app.facialHair === 'mustache') {
      pxRect(ctx, ox + 15, oy + 16, 6, 1, app.hairColor, s);
    } else if (app.facialHair === 'goatee') {
      pxRect(ctx, ox + 16, oy + 18, 4, 2, app.hairColor, s);
    }

    // --- MOUTH ---
    if (mood === 'happy') {
      pxRect(ctx, ox + 16, oy + 17, 4, 1, '#5A1E1E', s);
      pxRect(ctx, ox + 15, oy + 16, 1, 1, '#5A1E1E', s);
      pxRect(ctx, ox + 20, oy + 16, 1, 1, '#5A1E1E', s);
    } else if (mood === 'furious') {
      // Wide yelling mouth!
      pxRect(ctx, ox + 15, oy + 17, 6, 2, '#5A0E0E', s);
      pxRect(ctx, ox + 16, oy + 17, 4, 1, '#FFFFFF', s);
    } else if (mood === 'angry' || mood === 'arrested') {
      pxRect(ctx, ox + 16, oy + 17, 4, 1, '#5A1E1E', s);
      pxRect(ctx, ox + 15, oy + 18, 1, 1, '#5A1E1E', s);
      pxRect(ctx, ox + 20, oy + 18, 1, 1, '#5A1E1E', s);
    } else {
      pxRect(ctx, ox + 16, oy + 17, 4, 1, '#6E3530', s);
    }

    // --- POLICE OFFICERS & ARREST BARS OVERLAY ---
    if (mood === 'arrested') {
      // Draw two pixel-art police officers gripping the forger on left & right!
      const drawOfficer = (bx) => {
        // Uniform shoulders
        pxRect(ctx, bx, oy + 19, 9, 14, '#101828', s);
        pxRect(ctx, bx + 1, oy + 20, 7, 13, '#1E3A8A', s);
        pxRect(ctx, bx + 3, oy + 22, 2, 2, '#FACC15', s); // golden badge
        // Officer head & peaked police cap
        pxRect(ctx, bx + 1, oy + 11, 7, 8, '#D9A679', s);
        pxRect(ctx, bx, oy + 9, 9, 3, '#1E3A8A', s);
        pxRect(ctx, bx + 3, oy + 9, 2, 1, '#FACC15', s);
        pxRect(ctx, bx, oy + 11, 9, 1, '#0F172A', s);
      };
      drawOfficer(1);
      drawOfficer(29);
      // Detention iron bars across booth
      ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
      for (let x = 22; x < W; x += 36) {
        ctx.fillRect(x, 0, 5, H - 24);
      }
    }
  }

  function drawMiniCitizen(ctx, x, y, app, bobY) {
    const s = 3;
    const yy = y + bobY;
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(x + 2, y + 46, 24, 5);
    pxRect(ctx, (x + 6) / s, (yy + 34) / s, 2, 4, '#1B1F1D', s);
    pxRect(ctx, (x + 15) / s, (yy + 34) / s, 2, 4, '#1B1F1D', s);
    pxRect(ctx, (x + 3) / s, (yy + 16) / s, 7, 6, '#121513', s);
    pxRect(ctx, (x + 6) / s, (yy + 19) / s, 5, 5, app.outfitColor, s);
    pxRect(ctx, (x + 21) / s, (yy + 22) / s, 2, 3, '#F3E7CC', s);
    pxRect(ctx, (x + 6) / s, (yy + 5) / s, 5, 5, '#121513', s);
    pxRect(ctx, (x + 7.5) / s, (yy + 6.5) / s, 4, 4, app.skin, s);
    if (app.headwear === 'shemagh') {
      pxRect(ctx, (x + 6) / s, (yy + 3) / s, 5, 2, '#F4EFE4', s);
      pxRect(ctx, (x + 7) / s, (yy + 3) / s, 4, 1, '#141615', s);
    } else if (app.headwear === 'hijab') {
      pxRect(ctx, (x + 5) / s, (yy + 3) / s, 6, 4, app.outfitAccent || '#3D5A80', s);
      pxRect(ctx, (x + 8) / s, (yy + 7) / s, 3, 3, app.skin, s);
    } else if (app.headwear === 'sidara') {
      pxRect(ctx, (x + 6) / s, (yy + 2) / s, 5, 2, '#1D1E1E', s);
    } else {
      pxRect(ctx, (x + 6) / s, (yy + 3) / s, 5, 2, app.hairColor || '#222', s);
    }
    pxRect(ctx, (x + 15) / s, (yy + 10) / s, 1, 1, '#111', s);
  }

  function drawQueue(canvas, peopleApps, walkPhase = 0) {
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const W = canvas.width;
    const H = canvas.height;
    ctx.fillStyle = '#333D35'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#2B342D';
    for (let y = 12; y < 56; y += 14) ctx.fillRect(0, y, W, 2);
    ctx.fillStyle = '#232824'; ctx.fillRect(W - 96, 8, 88, 56);
    ctx.fillStyle = '#536256'; ctx.fillRect(W - 96, 8, 88, 5);
    ctx.fillStyle = '#151816'; ctx.fillRect(W - 78, 20, 48, 44);
    ctx.fillStyle = '#D99B26'; ctx.fillRect(W - 72, 13, 36, 5);
    ctx.fillStyle = '#4B524A'; ctx.fillRect(0, 62, W, 24);
    ctx.fillStyle = '#222723'; ctx.fillRect(0, 60, W, 3);
    for (let x = 30; x < W - 110; x += 90) { ctx.fillStyle = '#1B1F1D'; ctx.fillRect(x, 46, 4, 20); }
    ctx.fillStyle = '#6A756C'; ctx.fillRect(30, 50, W - 140, 3);
    const spacing = 54, startX = W - 148;
    for (let i = 0; i < peopleApps.length; i++) {
      const cx = startX - i * spacing;
      if (cx < -30) break;
      const bob = Math.sin(walkPhase + i * 0.9) > 0.4 ? -2 : 0;
      drawMiniCitizen(ctx, cx, 18, peopleApps[i], bob);
    }
  }

  window.PixelSprites = { drawPortrait, drawQueue };
})();
