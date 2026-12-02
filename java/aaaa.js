// Позначаємо, що JavaScript працює (контент не ховається, якщо скрипт не підключився)
document.documentElement.classList.add("js");

// Запасний варіант: якщо анімація не спрацювала, показуємо все через 2 секунди
setTimeout(() => {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
}, 2000);

// Кожен блок працює окремо: помилка в одному не ламає інші
function init(name, fn) {
  try {
    fn();
  } catch (e) {
    console.error("Помилка в блоці «" + name + "»:", e);
  }
}

// Рік у футері
init("рік", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});

// Мобільне меню
init("меню", () => {
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  if (!burger || !nav) return;

  burger.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    burger.classList.toggle("open", isOpen);
    burger.setAttribute("aria-expanded", isOpen);
  });

  nav.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      burger.classList.remove("open");
      burger.setAttribute("aria-expanded", false);
    })
  );
});

// Поява елементів при скролі
init("поява блоків", () => {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((el) => observer.observe(el));
});

// Клікабельний чекліст "План вступу"
init("чекліст", () => {
  const checks = document.querySelectorAll(".check");
  if (!checks.length) return;

  const progressFill = document.getElementById("progressFill");
  const progressText = document.getElementById("progressText");
  const STORAGE_KEY = "globalstudy-checklist";

  function updateProgress() {
    const done = document.querySelectorAll(".check.done").length;
    if (progressFill) progressFill.style.width = (done / checks.length) * 100 + "%";
    if (progressText) {
      progressText.textContent =
        done === checks.length
          ? "Чудово! Усі кроки виконано 🎉"
          : `Виконано ${done} з ${checks.length}`;
    }
  }

  function saveChecks() {
    try {
      const state = [...checks].map((c) => c.classList.contains("done"));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    checks.forEach((c, i) => {
      if (saved[i]) {
        c.classList.add("done");
        c.setAttribute("aria-pressed", "true");
      }
    });
  } catch (e) {}

  checks.forEach((check) =>
    check.addEventListener("click", () => {
      const isDone = check.classList.toggle("done");
      check.setAttribute("aria-pressed", isDone);
      updateProgress();
      saveChecks();
    })
  );
  updateProgress();
});

// Вкладки з країнами
init("країни", () => {
  const countries = {
    pl: {
      name: "Польща",
      price: "від 2 000 €/рік",
      lang: "Польська / англійська",
      deadline: "до 31 липня",
      desc: "Польща — один із найдоступніших напрямків для українців: сильні університети, помірні ціни та близькість до дому. Диплом визнається в усьому Європейському Союзі.",
      unis: ["Варшавський університет", "Ягеллонський університет (Краків)", "Політехніка Вроцлавська", "Університет ім. Адама Міцкевича (Познань)"],
      reqs: ["Атестат із перекладом", "Сертифікат польської або англійської (рівень B2)", "Мотиваційний лист"],
      pros: ["Невисока вартість життя", "Можна працювати під час навчання", "Багато програм англійською"],
    },
    de: {
      name: "Німеччина",
      price: "від 300 €/семестр",
      lang: "Німецька / англійська",
      deadline: "до 15 липня",
      desc: "У Німеччині навчання в державних університетах майже безкоштовне, а технічні та інженерні програми вважаються одними з найкращих у світі.",
      unis: ["Мюнхенський технічний університет", "Університет Гайдельберга", "Університет Гумбольдтів (Берлін)", "RWTH Аахен"],
      reqs: ["Підтвердження права на вступ (інколи потрібен підготовчий курс)", "Сертифікат німецької (TestDaF / DSH) або англійської", "Мотиваційний лист і CV"],
      pros: ["Мінімальна плата за навчання", "Сильні технічні програми", "Можливість залишитися для пошуку роботи після навчання"],
    },
    cz: {
      name: "Чехія",
      price: "від 0 € (чеською)",
      lang: "Чеська / англійська",
      deadline: "до 30 квітня",
      desc: "Чехія — це серце Європи, затишні студентські міста та можливість навчатися безкоштовно, якщо вивчити чеську. Програми англійською зазвичай платні.",
      unis: ["Карлів університет (Прага)", "Чеський технічний університет", "Університет Масарика (Брно)", "Технічний університет Брно"],
      reqs: ["Атестат із нострифікацією", "Вступні іспити з профільних предметів", "Сертифікат чеської (для безкоштовного навчання)"],
      pros: ["Безкоштовне навчання чеською", "Помірна вартість життя", "Зручне розташування в центрі Європи"],
    },
    uk: {
      name: "Велика Британія",
      price: "від 12 000 £/рік",
      lang: "Англійська",
      deadline: "до 31 січня",
      desc: "Британські університети славляться престижними дипломами та високою якістю викладання. Бакалаврат триває 3 роки, тож навчання можна завершити швидше.",
      unis: ["Оксфордський університет", "Кембриджський університет", "Імперський коледж Лондона", "University College London"],
      reqs: ["Заявка через систему UCAS", "Сертифікат IELTS (зазвичай від 6.0 до 7.0)", "Персональна заява та рекомендації"],
      pros: ["Міжнародно визнані дипломи", "Короткий бакалаврат (3 роки)", "Різні програми стипендій"],
    },
  };

  const tabContent = document.getElementById("tabContent");
  const tabs = document.querySelectorAll(".tab");
  if (!tabContent) return;

  function listHtml(items) {
    return "<ul>" + items.map((i) => `<li>${i}</li>`).join("") + "</ul>";
  }

  function showCountry(key) {
    const c = countries[key];
    if (!c) return;
    tabContent.innerHTML = `
      <h3>${c.name}</h3>
      <p class="desc">${c.desc}</p>
      <div class="info"><span>Вартість навчання</span><strong>${c.price}</strong></div>
      <div class="info"><span>Мова навчання</span><strong>${c.lang}</strong></div>
      <div class="info"><span>Подача документів</span><strong>${c.deadline}</strong></div>
      <div class="cols">
        <div><h4>Університети</h4>${listHtml(c.unis)}</div>
        <div><h4>Що потрібно</h4>${listHtml(c.reqs)}</div>
        <div><h4>Переваги</h4>${listHtml(c.pros)}</div>
      </div>
      <p class="disclaimer">* Дані орієнтовні. Актуальні умови та дедлайни уточнюйте на консультації.</p>
    `;
    // перезапуск анімації
    tabContent.style.animation = "none";
    tabContent.offsetHeight;
    tabContent.style.animation = "";
  }

  tabs.forEach((tab) =>
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      showCountry(tab.dataset.country);
    })
  );

  showCountry("pl");
});

// Модальне вікно запису на консультацію + форма
init("вікно запису", () => {
  const modal = document.getElementById("modal");
  const form = document.getElementById("form");
  const success = document.getElementById("success");
  if (!modal || !form) {
    console.warn("У index.html немає вікна запису (#modal / #form). Замініть index.html на актуальну версію.");
    return;
  }

  const nameInput = form.querySelector('[name="name"]');
  const phoneInput = form.querySelector('[name="phone"]');
  let lastFocused = null;

  function openModal() {
    lastFocused = document.activeElement;
    if (success) success.hidden = true;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    setTimeout(() => nameInput && nameInput.focus(), 50);
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  document.querySelectorAll("[data-open-modal]").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openModal();
    })
  );
  document.querySelectorAll("[data-close-modal]").forEach((el) =>
    el.addEventListener("click", closeModal)
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  function setError(input, message) {
    if (!input) return;
    input.classList.toggle("invalid", Boolean(message));
    const err = input.parentElement.querySelector(".error");
    if (err) err.textContent = message;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    if (!nameInput || nameInput.value.trim().length < 2) {
      setError(nameInput, "Введіть своє ім'я");
      valid = false;
    } else {
      setError(nameInput, "");
    }

    const digits = phoneInput ? phoneInput.value.replace(/\D/g, "") : "";
    if (digits.length < 10 || digits.length > 13) {
      setError(phoneInput, "Введіть коректний номер телефону");
      valid = false;
    } else {
      setError(phoneInput, "");
    }

    if (!valid) return;

    // Тут можна відправити дані на сервер (fetch). Поки що — лише повідомлення.
    if (success) success.hidden = false;
    form.reset();
    setTimeout(() => {
      if (!modal.hidden) closeModal();
    }, 2500);
  });
});