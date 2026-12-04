"use strict";

    (() => {
      // Fecha local del evento: 27 de febrero de 2027 a las 16:00.
      // Se construye con componentes locales para evitar desfases por UTC.
      const EVENT_DATE = new Date(2027, 1, 27, 16, 0, 0);
      const elements = {
        days: document.getElementById("days"),
        hours: document.getElementById("hours"),
        minutes: document.getElementById("minutes"),
        seconds: document.getElementById("seconds"),
        message: document.getElementById("countdown-message"),
        heading: document.getElementById("countdown-heading")
      };

      const pad = value => String(value).padStart(2, "0");

      let timerId;

      function updateCountdown() {
        const remaining = EVENT_DATE.getTime() - Date.now();

        if (remaining <= 0) {
          elements.days.textContent = "00";
          elements.hours.textContent = "00";
          elements.minutes.textContent = "00";
          elements.seconds.textContent = "00";
          elements.heading.textContent = "¡Hoy celebramos!";
          elements.message.textContent = "El Baby Shower de Annya Sophia ha comenzado o ya se celebró.";
          window.clearInterval(timerId);
          return;
        }

        const totalSeconds = Math.floor(remaining / 1000);
        const days = Math.floor(totalSeconds / 86400);
        const hours = Math.floor((totalSeconds % 86400) / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        elements.days.textContent = pad(days);
        elements.hours.textContent = pad(hours);
        elements.minutes.textContent = pad(minutes);
        elements.seconds.textContent = pad(seconds);
      }

      updateCountdown();
      timerId = window.setInterval(updateCountdown, 1000);

      // Prepara la confirmación con los datos indicados por la familia.
      const rsvpForm = document.getElementById("rsvp-form");
      if (rsvpForm) {
        rsvpForm.addEventListener("submit", event => {
          event.preventDefault();
          if (!rsvpForm.reportValidity()) return;

          const familyName = document.getElementById("family-name").value.trim();
          const guestCount = document.getElementById("guest-count").value;
          const message = [
            "¡Hola! Confirmo con mucha alegría nuestra asistencia al Baby Shower de Annya Sophia.",
            "Nombre de la familia: " + familyName,
            "Número de personas: " + guestCount
          ].join("\n");
          const whatsappNumber = "522295947771";
          const whatsappUrl = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
          const opened = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
          if (!opened) window.location.href = whatsappUrl;
        });
      }

      // Marca en la navegación la sección que está visible.
      const navLinks = [...document.querySelectorAll(".bottom-nav a")];
      const sections = navLinks
        .map(link => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
          const visible = entries
            .filter(entry => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

          if (!visible) return;
          navLinks.forEach(link => {
            const active = link.getAttribute("href") === `#${visible.target.id}`;
            if (active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        }, { rootMargin: "-25% 0px -55% 0px", threshold: [0, .25, .5] });

        sections.forEach(section => observer.observe(section));
      }

      //musica
      // ===== MÚSICA DE FONDO =====
      const musica = document.getElementById("musicaFondo");
      const botonMusica = document.getElementById("botonMusica");
      const trazo = document.querySelector("#iconoMusica path");

      if (musica && botonMusica && trazo) {
        const PLAY = "M8 5v14l11-7z";
        const PAUSE = "M6 5h4v14H6zM14 5h4v14h-4z";

        const actualizarIcono = () => {
          const reproduciendo = !musica.paused && !musica.ended;
          trazo.setAttribute("d", reproduciendo ? PAUSE : PLAY);
          botonMusica.setAttribute(
            "aria-label",
            reproduciendo ? "Pausar música" : "Reproducir música"
          );
        };

        botonMusica.addEventListener("click", async () => {
          try {
            if (musica.paused) await musica.play();
            else musica.pause();
          } catch (error) {
            console.error("Error al reproducir:", error);
          }
        });

        musica.addEventListener("play", actualizarIcono);
        musica.addEventListener("pause", actualizarIcono);
        musica.addEventListener("ended", actualizarIcono);
        musica.addEventListener("error", () =>
          console.error("No se pudo cargar musica.mp3. Revisa la ruta.")
        );

        actualizarIcono();
      }





    })();
