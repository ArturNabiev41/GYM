function calculateBMI() {
        const height = parseFloat(document.getElementById("height").value);
        const weight = parseFloat(document.getElementById("weight").value);

        if (!height || !weight) {
          alert("Пожалуйста, заполните все поля");
          return;
        }

        const heightInMeters = height / 100;
        const bmi = weight / (heightInMeters * heightInMeters);
        const roundedBmi = Math.round(bmi * 10) / 10;

        let category = "";
        let recommendations = [];
        let color = "";

        if (roundedBmi < 18.5) {
          category = "Недостаточный вес";
          color = "#0ea5e9";
          recommendations = [
            "• Увеличьте потребление калорий",
            "• Добавьте силовой тренинг",
            "• Консультируйтесь с врачом",
          ];
        } else if (roundedBmi < 25) {
          category = "Нормальный вес";
          color = "#10b981";
          recommendations = [
            "✓ Поддерживайте текущий вес",
            "✓ Регулярные тренировки",
            "✓ Сбалансированное питание",
          ];
        } else if (roundedBmi < 30) {
          category = "Избыточный вес";
          color = "#f59e0b";
          recommendations = [
            "• Умеренная дефицит калорий",
            "• Кардио-тренировки 3-4 раза в неделю",
            "• Снизьте потребление сладкого",
          ];
        } else {
          category = "Ожирение";
          color = "#ef4444";
          recommendations = [
            "• Проконсультируйтесь с врачом",
            "• Программа похудения с тренером",
            "• Диетическое сопровождение",
          ];
        }

        document.getElementById("bmiValue").textContent = roundedBmi;
        document.getElementById("bmiValue").style.color = color;
        document.getElementById("bmiResult").style.boxShadow = `0 0 10px ${color}`;
        document.getElementById("bmiCategory").textContent = category;
        document.getElementById("recommendations").innerHTML = recommendations
          .map((r) => `<li style="margin-bottom: 0.5rem;">${r}</li>`)
          .join("");
        document.getElementById("bmiResult").style.display = "block";
      }
      
      const registrationForm = document.getElementById("registrationForm");
      const regName = document.getElementById("regName");
      const regPhone = document.getElementById("regPhone");
      const regEmail = document.getElementById("regEmail");

      function loadSavedData() {
        const savedName = localStorage.getItem("fitclub_name");
        const savedPhone = localStorage.getItem("fitclub_phone");
        const savedEmail = localStorage.getItem("fitclub_email");

        if (savedName || savedPhone || savedEmail) {
          if (savedName) regName.value = savedName;
          if (savedPhone) regPhone.value = savedPhone;
          if (savedEmail) regEmail.value = savedEmail;
          document.getElementById("savedDataAlert").style.display = "block";
        }
      }

      regName.addEventListener("change", (e) =>
        localStorage.setItem("fitclub_name", e.target.value),
      );
      regPhone.addEventListener("change", (e) =>
        localStorage.setItem("fitclub_phone", e.target.value),
      );
      regEmail.addEventListener("change", (e) =>
        localStorage.setItem("fitclub_email", e.target.value),
      );

      registrationForm.addEventListener("submit", (e) => {
        e.preventDefault();

        if (!regName.value || !regPhone.value || !regEmail.value) {
          alert("Пожалуйста, заполните все обязательные поля");
          return;
        }

        document.getElementById("registrationSuccess").style.display = "block";
        registrationForm.style.display = "none";

        setTimeout(() => {
          document.getElementById("registrationSuccess").style.display = "none";
          registrationForm.style.display = "block";
        }, 3000);
      });

      loadSavedData();

      const planPrices = {
        econom: 29990,
        standart: 49990,
        premium: 79990,
      };

      const trainerPrices = {
        none: 0,
        once: 15000,
        twice: 30000,
        thrice: 45000,
      };

      const trainerLabels = {
        none: "Без тренера",
        once: "1 раз в неделю",
        twice: "2 раза в неделю",
        thrice: "3 раза в неделю",
      };

      function updateCalculator() {
        const selectedPlan = document.querySelector(
          'input[name="calcPlan"]:checked',
        ).value;
        const selectedTrainer = document.querySelector(
          'input[name="calcTrainer"]:checked',
        ).value;
        const months = parseInt(document.getElementById("monthsSlider").value);

        document.getElementById("monthsInput").value = months;

        const planPrice = planPrices[selectedPlan];
        const trainerPrice = trainerPrices[selectedTrainer];
        const monthlyPrice = planPrice + trainerPrice;

        const totalPrice = monthlyPrice * months;
        const discount = months >= 6 ? 0.05 : months >= 3 ? 0.03 : 0;
        const discountAmount = Math.round(totalPrice * discount);
        const finalPrice = totalPrice - discountAmount;
        const pricePerMonth = Math.round(finalPrice / months);

        // Update summary
        document.getElementById("summaryPlan").textContent =
          selectedPlan.charAt(0).toUpperCase() + selectedPlan.slice(1);
        document.getElementById("summaryTrainer").textContent =
          trainerLabels[selectedTrainer];
        document.getElementById("summaryMonthly").textContent =
          monthlyPrice.toLocaleString("ru-RU") + " ₸";
        document.getElementById("summaryMonths").textContent = months;

        // Update prices
        document.getElementById("costPrice").textContent =
          totalPrice.toLocaleString("ru-RU") + " ₸";

        if (discount > 0) {
          document.getElementById("discountRow").style.display = "block";
          document.getElementById("discountLabel").textContent =
            `Скидка (${Math.round(discount * 100)}%):`;
          document.getElementById("discountAmount").textContent =
            "-" + discountAmount.toLocaleString("ru-RU") + " ₸";
          document.getElementById("discountInfo").style.display = "block";
          document.getElementById("discountInfo").textContent =
            "✓ Скидка " +
            Math.round(discount * 100) +
            "% на долгосрочную подписку!";
        } else {
          document.getElementById("discountRow").style.display = "none";
          document.getElementById("discountInfo").style.display = "none";
        }

        document.getElementById("finalPrice").textContent =
          finalPrice.toLocaleString("ru-RU");
        document.getElementById("pricePerMonth").textContent =
          pricePerMonth.toLocaleString("ru-RU") + " ₸ в месяц";
      }

      // Add event listeners
      document.querySelectorAll('input[name="calcPlan"]').forEach((input) => {
        input.addEventListener("change", updateCalculator);
      });

      document
        .querySelectorAll('input[name="calcTrainer"]')
        .forEach((input) => {
          input.addEventListener("change", updateCalculator);
        });

      document.getElementById("monthsSlider").addEventListener("input", (e) => {
        document.getElementById("monthsInput").value = e.target.value;
        updateCalculator();
      });

      document.getElementById("monthsInput").addEventListener("change", (e) => {
        const value = Math.max(1, Math.min(12, parseInt(e.target.value) || 1));
        document.getElementById("monthsSlider").value = value;
        updateCalculator();
      });

      // Initialize calculator
      updateCalculator();

      // Smooth scroll
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute("href"));
          if (target) {
            target.scrollIntoView({ behavior: "smooth" });
          }
        });
      });