// Personalización principal
const config = {
  birthdayPerson: "KEYLA",
  sender: "TU HERMANO"
};

window.addEventListener("DOMContentLoaded", () => {
  const intro = document.getElementById("intro");
  const startBtn = document.getElementById("startBtn");
  const story = document.getElementById("story");
  const scene = document.getElementById("scene");
  const chapterLabel = document.getElementById("chapterLabel");
  const progressBar = document.getElementById("progressBar");
  const nextBtn = document.getElementById("nextBtn");
  const music = document.getElementById("music");
  const musicBtn = document.getElementById("musicBtn");
  const canvas = document.getElementById("effects");
  const ctx = canvas.getContext("2d");

  const chapters = [
    { label: "UNAS PALABRAS PARA TI", text: `Hola, ${config.birthdayPerson}...`, sub: "Hoy quiero dedicarte unos minutos." },
    { label: "MI HERMANA MAYOR", text: "Hoy no es un día cualquiera.", sub: "Hoy celebramos tu vida y la alegría de tenerte en mi camino." },
    { label: "GRACIAS", text: "Gracias por ser mi hermana mayor.", sub: "Por tus consejos, tu paciencia y por cada vez que, de una u otra manera, me has enseñado algo." },
    { label: "LO QUE SIGNIFICAS", text: "Te admiro más de lo que imaginas.", sub: "Aunque a veces no encuentre las palabras para decírtelo, valoro muchísimo la persona que eres." },
    { label: "NUESTRO LAZO", text: "La vida nos ha regalado muchos momentos.", sub: "Y espero que todavía nos queden muchísimas historias, risas y recuerdos por compartir." },
    { label: "MIS DESEOS PARA TI", text: "Que nunca te falten razones para sonreír.", sub: "Que tengas salud, tranquilidad, amor y fuerza para alcanzar cada uno de tus sueños." },
    { label: "SIEMPRE CONTARÁS CONMIGO", text: "Pase lo que pase, aquí tienes a tu hermano.", sub: "Para apoyarte, escucharte y celebrar contigo cada paso que des." },
    { label: "UN DESEO DE CORAZÓN", text: "Te mereces cosas maravillosas, KEYLA.", sub: "Que este nuevo año de vida te sorprenda con momentos tan bonitos como los que tú mereces." },
    { label: "UN ÚLTIMO DESEO", text: "¡Llegó el momento de celebrar!", sub: "Un deseo especial te espera." }
  ];

  let current = 0;
  let birthdayScreenShown = false;
  let started = false;
  let fireworks = [];
  let confetti = [];
  let animationFrame;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function showScene(index) {
    const item = chapters[index];
    chapterLabel.textContent = item.label;
    scene.classList.remove("visible");
    window.setTimeout(() => {
      if (index === chapters.length - 1) showCandleChallenge();
      else scene.innerHTML = `<h2>${item.text}</h2><p>${item.sub}</p>`;
      scene.classList.add("visible");
    }, 220);
    progressBar.style.width = `${((index + 1) / chapters.length) * 100}%`;
    nextBtn.innerHTML = index === chapters.length - 1 ? "Continuar <span>→</span>" : "Continuar <span>→</span>";
    nextBtn.disabled = index === chapters.length - 1;
    nextBtn.classList.toggle("continue-button", true);

    if (index === chapters.length - 1) launchGrandFinale();
  }


  function showCandleChallenge() {
    scene.innerHTML = `
      <div class="candle-challenge">
        <h2>¡APAGA LAS VELAS RÁPIDO!</h2>
        <p class="candle-instruction">¡Toca las llamas de las 3 velas en menos de 3 segundos!</p>
        <div class="birthday-cake" role="group" aria-label="Torta de cumpleaños con tres velas">
          <div class="candles">
            <button class="candle" type="button" aria-label="Apagar vela 1"><span class="flame"></span><span class="wick"></span><span class="candle-stick"></span></button>
            <button class="candle" type="button" aria-label="Apagar vela 2"><span class="flame"></span><span class="wick"></span><span class="candle-stick"></span></button>
            <button class="candle" type="button" aria-label="Apagar vela 3"><span class="flame"></span><span class="wick"></span><span class="candle-stick"></span></button>
          </div>
          <div class="cake-top"></div>
          <div class="cake-tier cake-tier-top"></div>
          <div class="cake-tier cake-tier-middle"></div>
          <div class="cake-tier cake-tier-bottom"></div>
          <div class="cake-plate"></div>
          <div class="pointing-finger" aria-hidden="true">☝️</div>
        </div>
        <p class="candle-feedback" id="candleFeedback" aria-live="polite">Toca cada llama para apagarla. ¡Rápido!</p>
      </div>`;
    const candles = [...scene.querySelectorAll(".candle")];
    const feedback = scene.querySelector("#candleFeedback");
    let firstBlowAt = null;
    let relightTimer = null;
    let completed = false;

    function relight() {
      candles.forEach(candle => {
        candle.classList.remove("is-out");
        candle.disabled = false;
      });
      firstBlowAt = null;
      feedback.textContent = "¡Se encendieron otra vez! Inténtalo más rápido.";
      relightTimer = null;
    }

    candles.forEach(candle => {
      candle.addEventListener("click", () => {
        if (completed || candle.classList.contains("is-out")) return;
        if (firstBlowAt === null) {
          firstBlowAt = Date.now();
          relightTimer = window.setTimeout(relight, 3000);
          feedback.textContent = "¡Eso es! ¡Apaga las que faltan!";
        }
        candle.classList.add("is-out");
        candle.disabled = true;
        const extinguished = candles.filter(item => item.classList.contains("is-out")).length;
        if (extinguished === 3 && Date.now() - firstBlowAt <= 3000) {
          completed = true;
          window.clearTimeout(relightTimer);
          feedback.textContent = "¡LO LOGRASTE, KEYLA! ✨ ¡Pide un deseo!";
          candles.forEach(item => item.disabled = true);
          createFirework(window.innerWidth * 0.5, window.innerHeight * 0.32);
          createFirework(window.innerWidth * 0.35, window.innerHeight * 0.28);
          createFirework(window.innerWidth * 0.65, window.innerHeight * 0.28);
          // Al apagar las tres velas, pasar automáticamente a la felicitación.
          window.setTimeout(() => advance(), 1100);
        }
      });
    });
  }

  function advance() {
    if (current < chapters.length - 1) {
      current++;
      showScene(current);
      return;
    }

    // Después de apagar las tres velas, mostrar la felicitación final.
    if (!birthdayScreenShown) {
      birthdayScreenShown = true;
      chapterLabel.textContent = "¡FELIZ CUMPLEAÑOS!";
      scene.classList.remove("visible");
      window.setTimeout(() => {
        scene.innerHTML = `
          <h2>¡Feliz cumpleaños, ${config.birthdayPerson}!</h2>
          <p>Que todos tus días tengan motivos para<br class="desktop-break"> brillar. Nunca olvides lo mucho que te quiero.</p>`;
        scene.classList.add("visible");
      }, 220);
      progressBar.style.width = "100%";
      nextBtn.hidden = true;
      launchGrandFinale();
      return;
    }

    // La felicitación es la pantalla final de la sorpresa.
    nextBtn.hidden = true;
  }

  startBtn.addEventListener("click", () => {
    if (started) return;
    started = true;
    intro.classList.add("hide");
    story.classList.add("active");
    music.volume = 0.55;
    music.play().catch(() => {
      musicBtn.classList.add("needs-click");
      musicBtn.setAttribute("aria-label", "Toca para iniciar la música");
    });
    showScene(current);
    launchGrandFinale();
  });
  nextBtn.addEventListener("click", advance);

  musicBtn.addEventListener("click", () => {
    if (music.paused) music.play().catch(() => {});
    else music.pause();
  });
  music.addEventListener("play", () => {
    musicBtn.classList.add("playing");
    musicBtn.textContent = "Ⅱ";
  });
  music.addEventListener("pause", () => {
    musicBtn.classList.remove("playing");
    musicBtn.textContent = "♫";
  });


  function launchGrandFinale() {
    for (let i = 0; i < 5; i++) {
      window.setTimeout(() => createFirework(
        window.innerWidth * (0.15 + Math.random() * 0.7),
        window.innerHeight * (0.12 + Math.random() * 0.48)
      ), i * 420);
    }
    for (let i = 0; i < 100; i++) {
      confetti.push({
        x: Math.random() * window.innerWidth,
        y: -Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 1.8,
        vy: 1.5 + Math.random() * 2.5,
        size: 2 + Math.random() * 3,
        life: 220 + Math.random() * 120
      });
    }
  }

  function createFirework(x, y) {
    const colors = ["#f8d477", "#fff0bd", "#d7a84b", "#ffffff", "#b98b36"];
    const count = 65;
    for (let i = 0; i < count; i++) {
      const angle = Math.PI * 2 * i / count;
      const speed = 1.2 + Math.random() * 3.6;
      fireworks.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.008 + Math.random() * 0.012,
        size: 1 + Math.random() * 2.1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function animateEffects() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    fireworks = fireworks.filter(p => p.alpha > 0.02);
    fireworks.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      p.vx *= 0.985; p.vy = p.vy * 0.985 + 0.018;
      p.alpha -= p.decay;
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 12;
      ctx.shadowColor = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    confetti = confetti.filter(p => p.life > 0 && p.y < window.innerHeight + 20);
    confetti.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.life--;
      ctx.globalAlpha = Math.min(1, p.life / 50);
      ctx.fillStyle = "#d9b35e";
      ctx.fillRect(p.x, p.y, p.size, p.size * 1.8);
    });
    ctx.globalAlpha = 1;
    animationFrame = requestAnimationFrame(animateEffects);
  }
  animateEffects();

  // Destellos dorados discretos en el fondo.
  const stars = document.querySelector(".stars");
  for (let i = 0; i < 55; i++) {
    const star = document.createElement("i");
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 5}s`;
    star.style.animationDuration = `${3 + Math.random() * 4}s`;
    stars.appendChild(star);
  }
});
