const prevBtns = document.querySelectorAll(".btn-prev");
const nextBtns = document.querySelectorAll(".btn-next");
const progress = document.getElementById("progress");
const formSteps = document.querySelectorAll(".form-step");
const progressSteps = document.querySelectorAll(".progress-step");

let formStepsNum = 0;
// Next düyməsi
nextBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault(); // Default hərəkəti dayandırır
  
      const currentStep = formSteps[formStepsNum];
      let valid = true;
  
      // Step 1-3 input, select, textarea yoxlanışı
      const inputs = currentStep.querySelectorAll('input, select, textarea');
      inputs.forEach(input => {
        if (!input.value) {
          valid = false;
          showError('Zəhmət olmasa bütün xanaları doldurun!');
        }
      });
  
      // Step 4 – Quiz yoxlanışı
      if (currentStep.id === "step-4") {
        const questions = currentStep.querySelectorAll('.quiz-question');
        questions.forEach(q => {
          const selected = q.querySelector('.quiz-btn.selected');
          if (!selected) {
            valid = false;
            showError('Zəhmət olmasa bütün quiz suallarını cavablayın!');
          }
        });
      }
  
      if (valid) {
        formStepsNum++;
        updateFormSteps();
        updateProgressbar();
      }
    });
  });
  

// Prev düyməsi
prevBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    formStepsNum--;
    updateFormSteps();
    updateProgressbar();
  });
});

// Addım dəyişmə
function updateFormSteps() {
  formSteps.forEach((formStep) => {
    formStep.classList.contains("form-step-active") &&
      formStep.classList.remove("form-step-active");
  });
  formSteps[formStepsNum].classList.add("form-step-active");
}

// Progress bar
function updateProgressbar() {
  progressSteps.forEach((progressStep, idx) => {
    if (idx <= formStepsNum) {
      progressStep.classList.add("progress-step-active");
    } else {
      progressStep.classList.remove("progress-step-active");
    }
  });

  const progressActive = document.querySelectorAll(".progress-step-active");
  progress.style.width =
    ((progressActive.length - 1) / (progressSteps.length - 1)) * 100 + "%";
}

const phoneInput = document.getElementById("phone");

phoneInput.addEventListener("input", function () {
  // Rəqəmlərdən başqa simvolları sil
  this.value = this.value.replace(/\D/g, "");

  // Maksimum 9 rəqəm (50 XXX XX XX formatı üçün)
  if (this.value.length > 9) {
    this.value = this.value.slice(0, 9);
  }
});
const quizButtons = document.querySelectorAll(".quiz-btn");
quizButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault(); // scroll-u dayandırır
      const parent = btn.parentElement;
      parent.querySelectorAll(".quiz-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });
  
// Error message funksiyası
function showError(message) {
    // Əgər box yoxdursa yaradılır
    let errorBox = document.querySelector('.error-box');
    if (!errorBox) {
      errorBox = document.createElement('div');
      errorBox.className = 'error-box';
      document.body.appendChild(errorBox);
    }
  
    errorBox.textContent = message;
    errorBox.style.display = 'block';
    errorBox.style.opacity = '1';
  
    // 3 saniyə sonra yox edilir
    setTimeout(() => {
      errorBox.style.opacity = '0';
      setTimeout(() => {
        errorBox.style.display = 'none';
      }, 300);
    }, 3000);
  }
  
  // Form validation nümunəsi
  const form = document.getElementById('multiStepForm');
  
  form.addEventListener('submit', function(e) {
    e.preventDefault(); // Formun default göndərməsini dayandırır
  
    // Məsələn Step 1 inputları yoxlayaq
    const inputs = form.querySelectorAll('.form-step-active input, .form-step-active select, .form-step-active textarea');
  
    let valid = true;
    inputs.forEach(input => {
      if (!input.value) {
        valid = false;
        showError('Zəhmət olmasa bütün xanaları doldurun!');
      }
    });
  
    if (valid) {
      // Burada formu göndərə bilərsən
      console.log('Form göndərilə bilər');
      form.submit(); // real göndərmə
    }
  });
  