document.querySelector("#calcButton").addEventListener("click", function() {
    const age = parseInt(document.querySelector("#ageInput").value);
        const result = document.querySelector("#calcResult");
        if (!age || age<0) {
            result.textContent = "Введите корректный возраст";
            result.computedStyleMap.color = "red";
            return;
        }
        const pensionAge = 65;
        const yearLeft = pensionAge - age;

        if (yearLeft <= 0) {
            result.textContent ="Вы уже достигли пенсионного возраста.";
        }else{
            result.textContent = `До пенсии осталось ${yearLeft} лет.`;
        }
    result.style.color = "green";
})
