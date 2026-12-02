const config = {
	birthdayPerson: "KEYLA",
	sender: "TU HERMANO"
};

window.onload = () => {

	const intro = document.getElementById("intro");
	const startBtn = document.getElementById("startBtn");

	const scene = document.getElementById("scene");

	const music = document.getElementById("music");
	const musicBtn = document.getElementById("musicBtn");

	const glow = document.querySelector(".cursor-glow");

	const canvas = document.getElementById("confetti");
	const ctx = canvas.getContext("2d");

	canvas.width = window.innerWidth;
	canvas.height = window.innerHeight;

	let started = false;
	let currentScene = 0;

	const scenes = [

		`Hola, ${config.birthdayPerson}...`,

		"Hoy es un día muy especial, porque celebramos tu vida.",

		"Quiero que sepas lo agradecido que estoy por tenerte como hermana.",

		"Gracias por tus consejos, por tu cariño y por estar ahí cuando te necesito.",

		"Aunque a veces no te lo diga, te admiro mucho.",

		"Siempre has sido un ejemplo para mí, y me siento orgulloso de ser tu hermano.",

		"Espero que nunca te falten motivos para sonreír.",

		"Que cada sueño que guardas en tu corazón se vaya haciendo realidad.",

		"Que la vida te regale salud, tranquilidad, amor y muchísimas alegrías.",

		"Y recuerda que, pase lo que pase, siempre podrás contar conmigo.",

		"Tal vez no seamos perfectos, pero tenerte como hermana mayor es un regalo.",

		"Gracias por cada momento, cada enseñanza y cada recuerdo que compartimos.",

		"Te quiero mucho, hermanita. ¡Nunca dejes de brillar!",

		"3...",

		"2...",

		"1...",

		`🎂 ¡FELIZ CUMPLEAÑOS, ${config.birthdayPerson}! 🎂`,

		"Que este nuevo año de vida esté lleno de bendiciones, metas cumplidas y momentos inolvidables.",

		`Con mucho cariño, tu hermano ❤️ ${config.sender}`
	];

	startBtn.addEventListener("click", () => {

		if (started) return;

		started = true;

		intro.classList.add("hide");

		music.play().catch(() => { });

		hearts();
		setTimeout(() => {

			nextScene();

			setInterval(nextScene, 3500);

		}, 800);
	});

	function nextScene() {

		if (currentScene >= scenes.length) return;

		scene.classList.remove("show");

		setTimeout(() => {

			scene.innerHTML = `<h1>${scenes[currentScene]}</h1>`;

			scene.classList.add("show");

			currentScene++;

			if (currentScene === 10) {
				balloons();
			}

			if (currentScene === 17) {
				confetti();
			}

			if (currentScene === scenes.length && !music.paused) {

				let volume = music.volume;

				const fade = setInterval(() => {

					if (volume > 0.05) {

						volume -= 0.05;
						music.volume = volume;

					} else {

						clearInterval(fade);

						music.pause();
						music.currentTime = 0;
						music.volume = 1;

					}

				}, 200);
			}

		}, 300);
	}

	musicBtn.addEventListener("click", () => {

		if (music.paused) {

			music.play();

		} else {

			music.pause();
		}
	});

	music.addEventListener("play", () => {

		musicBtn.innerHTML =
			'<i class="fas fa-pause"></i>';

		musicBtn.classList.add("playing");
	});

	music.addEventListener("pause", () => {

		musicBtn.innerHTML =
			'<i class="fas fa-play"></i>';

		musicBtn.classList.remove("playing");
	});

	document.addEventListener("mousemove", e => {

		glow.style.left = e.clientX + "px";
		glow.style.top = e.clientY + "px";
	});

	function hearts() {

		setInterval(() => {

			const heart = document.createElement("div");

			heart.className = "heart";

			heart.innerHTML = "❤️";

			heart.style.left =
				Math.random() * 100 + "vw";

			document.body.appendChild(heart);

			setTimeout(() => {

				heart.remove();

			}, 5000);

		}, 400);
	}

	function balloons() {

		for (let i = 0; i < 12; i++) {

			const balloon =
				document.createElement("div");

			balloon.className = "balloon";

			balloon.style.left =
				Math.random() * 100 + "vw";

			balloon.style.background =
				`hsl(${Math.random() * 360},70%,70%)`;

			document.body.appendChild(balloon);
		}
	}

	let particles = [];

	function confetti() {

		for (let i = 0; i < 200; i++) {

			particles.push({

				x: Math.random() * canvas.width,

				y: Math.random() * canvas.height,

				dy: Math.random() * 4 + 2,

				color:
					`hsl(${Math.random() * 360},100%,60%)`
			});
		}

		animateConfetti();
	}

	function animateConfetti() {

		ctx.clearRect(
			0,
			0,
			canvas.width,
			canvas.height
		);

		particles.forEach(p => {

			ctx.fillStyle = p.color;

			ctx.fillRect(
				p.x,
				p.y,
				6,
				6
			);

			p.y += p.dy;

			if (p.y > canvas.height) {

				p.y = 0;
			}
		});

		requestAnimationFrame(
			animateConfetti
		);
	}

	window.addEventListener("resize", () => {

		canvas.width = window.innerWidth;
		canvas.height = window.innerHeight;
	});
};