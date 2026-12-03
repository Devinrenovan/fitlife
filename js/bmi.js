
const bmiForm = document.getElementById("bmiForm");

const bmiModal = document.getElementById("bmiModal");
const closeModal = document.getElementById("closeModal");
const recalculateButton = document.getElementById("recalculateButton");

const bmiValue = document.getElementById("bmiValue");
const bmiCategory = document.getElementById("bmiCategory");
const bmiDescription = document.getElementById("bmiDescription");

const resultGender = document.getElementById("resultGender");
const resultWeight = document.getElementById("resultWeight");
const resultHeight = document.getElementById("resultHeight");
const bmiActivity = document.getElementById("bmiActivity");


// Menentukan kategori BMI
function getBMICategory(bmi) {

    if (bmi < 18.5) {
        return {
            category: "Berat Badan Kurang",
            description: "Hasil BMI menunjukkan berat badan berada di bawah rentang normal. Perhatikan kecukupan asupan nutrisi dan pertimbangkan konsultasi dengan tenaga kesehatan.",
            activity: "Mulailah dengan aktivitas ringan seperti jalan santai, yoga, atau latihan kekuatan ringan. Perhatikan asupan nutrisi dan istirahat yang cukup.",
            className: "underweight"
        };
    }

    if (bmi < 25) {
        return {
            category: "Berat Badan Normal",
            description: "Hasil BMI berada dalam rentang normal. Pertahankan kebiasaan makan seimbang dan aktivitas fisik secara teratur.",
            activity: "Pertahankan aktivitas seperti jogging, bersepeda, berenang, atau latihan kekuatan. Kombinasikan latihan kardio dan kekuatan sesuai kemampuan.",
            className: "normal"
        };
    }

    if (bmi < 30) {
        return {
            category: "Berat Badan Berlebih",
            description: "Hasil BMI berada di atas rentang normal. Kamu dapat memperhatikan pola makan, aktivitas fisik, dan kebiasaan hidup sehari-hari.",
            activity: "Coba aktivitas berdampak rendah seperti jalan cepat, bersepeda, atau berenang. Tingkatkan durasi dan intensitas secara bertahap.",
            className: "overweight"
        };
    }

    return {
        category: "Obesitas",
        description: "Hasil BMI berada dalam kategori obesitas. BMI bukan diagnosis, tetapi sebaiknya jadikan hasil ini sebagai alasan untuk berkonsultasi dengan tenaga kesehatan.",
        activity: "Mulailah dengan aktivitas ringan sesuai kemampuan, misalnya jalan santai atau bersepeda statis. Konsultasikan rencana aktivitas dengan tenaga kesehatan.",
        className: "obesity"
    };
}


// Menampilkan pop-up hasil
function showBMIResult(gender, weight, height, bmi) {

    const result = getBMICategory(bmi);

    bmiValue.textContent = bmi.toFixed(1);

    bmiCategory.textContent = result.category;
    bmiCategory.className = `bmi-result-category ${result.className}`;

    bmiDescription.textContent = result.description;

    resultGender.textContent = gender;
    resultWeight.textContent = `${weight} kg`;
    resultHeight.textContent = `${height} cm`;

    bmiActivity.textContent = result.activity;

    bmiModal.classList.add("show");
    bmiModal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    closeModal.focus();
}


// Menutup pop-up
function hideBMIResult() {

    bmiModal.classList.remove("show");
    bmiModal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");
}


// Proses perhitungan BMI
bmiForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const selectedGender = document.querySelector(
        'input[name="gender"]:checked'
    );

    const weight = Number(document.getElementById("weight").value);
    const height = Number(document.getElementById("height").value);

    if (!selectedGender) {
        alert("Silakan pilih jenis kelamin terlebih dahulu.");
        return;
    }

    if (
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0 ||
        weight > 500 ||
        height < 50 ||
        height > 250
    ) {
        alert("Masukkan berat badan dan tinggi badan dengan benar.");
        return;
    }

    // Mengambil pilihan jenis kelamin
    const gender = selectedGender.value;

    // Konversi tinggi badan dari cm ke meter
    const heightInMeter = height / 100;

    // Rumus BMI = berat badan / tinggi badan kuadrat
    const bmi = weight / (heightInMeter * heightInMeter);

    showBMIResult(gender, weight, height, bmi);

});


// Tombol tutup
closeModal.addEventListener("click", hideBMIResult);


// Tombol hitung ulang
recalculateButton.addEventListener("click", function() {

    hideBMIResult();

    document.getElementById("weight").focus();

});


// Klik area luar pop-up untuk menutup
bmiModal.addEventListener("click", function(event) {

    if (event.target === bmiModal) {
        hideBMIResult();
    }

});


// Tombol Escape untuk menutup pop-up
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && bmiModal.classList.contains("show")) {
        hideBMIResult();
    }

});
