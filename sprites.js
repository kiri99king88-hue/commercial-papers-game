// 16-bit Retro Pixel-Art Character & Long Queue Renderer (Papers, Please Style)

(function () {
  function pxRect(ctx, x, y, w, h, color, scale) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x * scale), Math.round(y * scale), Math.round(w * scale), Math.round(h * scale));
  }

  /**
   * Draws a detailed 16-bit pixel-art portrait (36x34 logical pixels scaled up)
   * appearance: { skin, skinDark, hairColor, hairStyle, headwear, outfit, outfitColor, outfitAccent, facialHair, glasses, gender }
   * mood: 'neutral' | 'happy' | 'angry'
   */
  function drawPortrait(canvas, app, mood = 'neutral') {
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Background booth glass subtle vertical bars
    ctx.fillStyle = '#38463C';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#2E3A31';
    for (let x = 0; x < W; x += 24) {
      ctx.fillRect(x, 0, 2, H);
    }
    // Counter ledge at bottom
    ctx.fillStyle = '#242925';
    ctx.fillRect(0, H - 24, W, 24);
    ctx.fillStyle = '#4E5C52';
    ctx.fillRect(0, H - 26, W, 3);

    if (!app) return;

    const s = 6; // pixel size
    const ox = 2; // x offset in logical px
    const oy = 3; // y offset in logical px

    // --- SHOULDERS / OUTFIT ---
    pxRect(ctx, ox + 6, oy + 22, 24, 11, '#141715', s); // dark outline
    pxRect(ctx, ox + 7, oy + 23, 22, 10, app.outfitColor, s);

    if (app.outfit === 'suit') {
      // White shirt V + tie
      pxRect(ctx, ox + 15, oy + 23, 6, 9, '#EFECE2', s);
      pxRect(ctx, ox + 17, oy + 24, 2, 8, app.outfitAccent || '#8F2227', s);
      // Lapels
      pxRect(ctx, ox + 13, oy + 23, 2, 7, '#1B1F1D', s);
      pxRect(ctx, ox + 21, oy + 23, 2, 7, '#1B1F1D', s);
    } else if (app.outfit === 'bisht') {
      // Traditional Iraqi dishdasha + bisht gold trim
      pxRect(ctx, ox + 14, oy + 23, 8, 10, '#E8DFC8', s);
      pxRect(ctx, ox + 13, oy + 23, 1, 10, '#D4A537', s);
      pxRect(ctx, ox + 22, oy + 23, 1, 10, '#D4A537', s);
    } else if (app.outfit === 'coat') {
      pxRect(ctx, ox + 15, oy + 23, 6, 10, app.outfitAccent || '#D9CBB0', s);
      pxRect(ctx, ox + 17, oy + 25, 1, 1, '#1A1C1B', s);
      pxRect(ctx, ox + 17, oy + 28, 1, 1, '#1A1C1B', s);
    } else {
      // Shirt collar
      pxRect(ctx, ox + 15, oy + 23, 6, 3, app.outfitAccent || '#DDD5C0', s);
    }

    // --- NECK ---
    pxRect(ctx, ox + 15, oy + 19, 6, 5, app.skinDark, s);
    pxRect(ctx, ox + 16, oy + 20, 4, 3, app.skin, s);

    // --- HEADWEAR BACK (Hijab / Shemagh drape) ---
    if (app.headwear === 'shemagh') {
      pxRect(ctx, ox + 9, oy + 7, 18, 17, '#ECE6D8', s);
      // Red/black checkered hints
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
    pxRect(ctx, ox + 11, oy + 7, 14, 14, '#141715', s); // outline
    pxRect(ctx, ox + 12, oy + 8, 12, 12, app.skin, s);
    // Subtle cheek/jaw shadow
    pxRect(ctx, ox + 12, oy + 18, 12, 2, app.skinDark, s);
    // Ears (unless hijab/shemagh covers them)
    if (app.headwear !== 'hijab' && app.headwear !== 'shemagh') {
      pxRect(ctx, ox + 11, oy + 12, 1, 3, app.skinDark, s);
      pxRect(ctx, ox + 24, oy + 12, 1, 3, app.skinDark, s);
    }

    // --- HAIR / HEADWEAR TOP ---
    if (app.headwear === 'shemagh') {
      pxRect(ctx, ox + 10, oy + 5, 16, 4, '#F4EFE4', s);
      // Black Agal
      pxRect(ctx, ox + 11, oy + 5, 14, 2, '#141615', s);
      pxRect(ctx, ox + 12, oy + 6, 12, 1, '#2D302E', s);
    } else if (app.headwear === 'hijab') {
      const hc = app.outfitAccent || '#3D5A80';
      pxRect(ctx, ox + 11, oy + 6, 14, 3, hc, s);
    } else if (app.headwear === 'sidara') {
      // Classic Iraqi Sidara cap
      pxRect(ctx, ox + 11, oy + 4, 14, 5, '#1D1E1E', s);
      pxRect(ctx, ox + 13, oy + 5, 10, 2, '#343636', s);
    } else if (app.headwear === 'cap') {
      pxRect(ctx, ox + 11, oy + 5, 14, 3, app.outfitAccent || '#2D4F6C', s);
      pxRect(ctx, ox + 10, oy + 7, 17, 1, '#1A2D3E', s);
    } else {
      // Hair styles
      if (app.hairStyle === 'short') {
        pxRect(ctx, ox + 11, oy + 6, 14, 3, app.hairColor, s);
        pxRect(ctx, ox + 11, oy + 9, 2, 3, app.hairColor, s);
        pxRect(ctx, ox + 23, oy + 9, 2, 3, app.hairColor, s);
      } else if (app.hairStyle === 'curly') {
        pxRect(ctx, ox + 10, oy + 5, 16, 4, app.hairColor, s);
        pxRect(ctx, ox + 10, oy + 8, 2, 4, app.hairColor, s);
        pxRect(ctx, ox + 24, oy + 8, 2, 4, app.hairColor, s);
      } else if (app.hairStyle === 'parted') {
        pxRect(ctx, ox + 11, oy + 6, 14, 3, app.hairColor, s);
        pxRect(ctx, ox + 15, oy + 6, 1, 2, app.skin, s);
        pxRect(ctx, ox + 11, oy + 9, 1, 3, app.hairColor, s);
        pxRect(ctx, ox + 24, oy + 9, 1, 3, app.hairColor, s);
      } else if (app.hairStyle === 'bald') {
        pxRect(ctx, ox + 11, oy + 9, 1, 3, app.hairColor, s);
        pxRect(ctx, ox + 24, oy + 9, 1, 3, app.hairColor, s);
        pxRect(ctx, ox + 15, oy + 8, 3, 1, '#FFF3DF', s); // shine
      }
    }

    // --- EYEBROWS & EYES ---
    const browY = mood === 'angry' ? oy + 12 : oy + 11;
    pxRect(ctx, ox + 14, browY, 3, 1, app.hairColor || '#1C1B1A', s);
    pxRect(ctx, ox + 19, browY, 3, 1, app.hairColor || '#1C1B1A', s);
    if (mood === 'angry') {
      pxRect(ctx, ox + 16, oy + 13, 1, 1, '#1A1A1A', s);
      pxRect(ctx, ox + 19, oy + 13, 1, 1, '#1A1A1A', s);
    }

    // Eyes
    pxRect(ctx, ox + 14, oy + 13, 2, 2, '#FFFFFF', s);
    pxRect(ctx, ox + 20, oy + 13, 2, 2, '#FFFFFF', s);
    pxRect(ctx, ox + 15, oy + 13, 1, 2, '#141414', s);
    pxRect(ctx, ox + 20, oy + 13, 1, 2, '#141414', s);

    // --- GLASSES ---
    if (app.glasses === 'round' || app.glasses === 'rect') {
      const gc = '#191B1A';
      pxRect(ctx, ox + 13, oy + 12, 4, 1, gc, s);
      pxRect(ctx, ox + 13, oy + 15, 4, 1, gc, s);
      pxRect(ctx, ox + 13, oy + 12, 1, 4, gc, s);
      pxRect(ctx, ox + 16, oy + 12, 1, 4, gc, s);
      pxRect(ctx, ox + 17, oy + 13, 2, 1, gc, s); // bridge
      pxRect(ctx, ox + 19, oy + 12, 4, 1, gc, s);
      pxRect(ctx, ox + 19, oy + 15, 4, 1, gc, s);
      pxRect(ctx, ox + 19, oy + 12, 1, 4, gc, s);
      pxRect(ctx, ox + 22, oy + 12, 1, 4, gc, s);
    }

    // --- NOSE ---
    pxRect(ctx, ox + 17, oy + 14, 2, 2, app.skinDark, s);

    // --- FACIAL HAIR ---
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
    } else if (mood === 'angry') {
      pxRect(ctx, ox + 16, oy + 17, 4, 1, '#5A1E1E', s);
      pxRect(ctx, ox + 15, oy + 18, 1, 1, '#5A1E1E', s);
      pxRect(ctx, ox + 20, oy + 18, 1, 1, '#5A1E1E', s);
    } else {
      pxRect(ctx, ox + 16, oy + 17, 4, 1, '#6E3530', s);
    }
  }

  /**
   * Draws a miniature 16-bit sprite of a citizen in the long queue
   */
  function drawMiniCitizen(ctx, x, y, app, bobY) {
    const s = 3;
    const yy = y + bobY;
    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(x + 2, y + 48, 24, 5);
    // Legs
    pxRect(ctx, (x + 6) / s, (yy + 36) / s, 2, 4, '#1B1F1D', s);
    pxRect(ctx, (x + 15) / s, (yy + 36) / s, 2, 4, '#1B1F1D', s);
    // Torso
    pxRect(ctx, (x + 3) / s, (yy + 18) / s, 7, 6, '#121513', s);
    pxRect(ctx, (x + 6) / s, (yy + 21) / s, 5, 5, app.outfitColor, s);
    // Paper in hand
    pxRect(ctx, (x + 21) / s, (yy + 24) / s, 2, 3, '#F3E7CC', s);
    // Head
    pxRect(ctx, (x + 6) / s, (yy + 6) / s, 5, 5, '#121513', s);
    pxRect(ctx, (x + 7.5) / s, (yy + 7.5) / s, 4, 4, app.skin, s);
    // Headwear / Hair
    if (app.headwear === 'shemagh') {
      pxRect(ctx, (x + 6) / s, (yy + 4) / s, 5, 2, '#F4EFE4', s);
      pxRect(ctx, (x + 7) / s, (yy + 4) / s, 4, 1, '#141615', s);
    } else if (app.headwear === 'hijab') {
      pxRect(ctx, (x + 5) / s, (yy + 4) / s, 6, 4, app.outfitAccent || '#3D5A80', s);
      pxRect(ctx, (x + 8) / s, (yy + 8) / s, 3, 3, app.skin, s);
    } else if (app.headwear === 'sidara') {
      pxRect(ctx, (x + 6) / s, (yy + 3) / s, 5, 2, '#1D1E1E', s);
    } else {
      pxRect(ctx, (x + 6) / s, (yy + 4) / s, 5, 2, app.hairColor || '#222', s);
    }
    // Eye dot facing booth (right)
    pxRect(ctx, (x + 15) / s, (yy + 11) / s, 1, 1, '#111', s);
  }

  /**
   * Draws the long outdoor queue strip (Papers, Please top bar style)
   */
  function drawQueue(canvas, peopleApps, walkPhase = 0) {
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const W = canvas.width;
    const H = canvas.height;

    // Sky / olive wall backdrop
    ctx.fillStyle = '#333D35';
    ctx.fillRect(0, 0, W, H);
    // Brick pattern lines
    ctx.fillStyle = '#2B342D';
    for (let y = 12; y < 58; y += 14) {
      ctx.fillRect(0, y, W, 2);
    }

    // Booth building door on the RIGHT (RTL flow: queue waits from left to right toward booth)
    ctx.fillStyle = '#232824';
    ctx.fillRect(W - 96, 8, 88, 62);
    ctx.fillStyle = '#536256';
    ctx.fillRect(W - 96, 8, 88, 5);
    ctx.fillStyle = '#151816';
    ctx.fillRect(W - 78, 22, 48, 48);
    // Lit window sign
    ctx.fillStyle = '#D99B26';
    ctx.fillRect(W - 72, 14, 36, 5);

    // Sidewalk pavement
    ctx.fillStyle = '#4B524A';
    ctx.fillRect(0, 68, W, 24);
    ctx.fillStyle = '#222723';
    ctx.fillRect(0, 66, W, 3);

    // Iron queue barrier posts
    for (let x = 30; x < W - 110; x += 90) {
      ctx.fillStyle = '#1B1F1D';
      ctx.fillRect(x, 52, 4, 20);
    }
    ctx.fillStyle = '#6A756C';
    ctx.fillRect(30, 56, W - 140, 3);

    // Draw long line of distinct citizens!
    const spacing = 54;
    const startX = W - 148;
    for (let i = 0; i < peopleApps.length; i++) {
      const cx = startX - i * spacing;
      if (cx < -30) break;
      const bob = Math.sin(walkPhase + i * 0.9) > 0.4 ? -2 : 0;
      drawMiniCitizen(ctx, cx, 22, peopleApps[i], bob);
    }
  }

  window.PixelSprites = { drawPortrait, drawQueue };
})();
