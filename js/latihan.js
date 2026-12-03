
const workoutGrid = document.getElementById("workoutGrid");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const filterButtons = document.querySelectorAll(".filter-btn");

let workoutData = [];
let selectedCategory = "Semua";
let selectedProgram = null;

// Mengambil ID program dari URL
const programIdFromURL = new URLSearchParams(
    window.location.search
).get("program");

// Pemetaan gerakan untuk setiap program
const programWorkoutMap = {
    1: {
        nama: "Muscle Building",
        latihan: [2, 5, 6, 7, 8, 3, 9, 18]
    },

    2: {
        nama: "Fat Burning",
        latihan: [3, 9, 10, 11, 12, 13, 14, 18, 20]
    },

    3: {
        nama: "Full Body Workout",
        latihan: [1, 3, 4, 7, 9, 10, 13, 14, 18, 19]
    },

    4: {
        nama: "Beginner Workout",
        latihan: [1, 3, 4, 5, 9, 10, 11, 12, 15, 16, 17, 18]
    },

    5: {
        nama: "Upper Body",
        latihan: [1, 2, 4, 5, 6, 8, 19]
    },

    6: {
        nama: "Lower Body",
        latihan: [3, 7, 9, 11, 12, 16, 18, 20]
    },

    7: {
        nama: "Cardio Training",
        latihan: [10, 11, 12, 13, 14, 20]
    },

    8: {
        nama: "Flexibility Training",
        latihan: [15, 16, 17]
    }
};


// Membaca parameter URL
function readURLParameters() {
    const params = new URLSearchParams(window.location.search);

    const programId = params.get("program");
    const categoryFromURL = params.get("kategori");

    if (programId) {
        selectedProgram = programWorkoutMap[programId] || null;
    }

    if (categoryFromURL) {
        const categoryExists = Array.from(filterButtons).some(
            button =>
                button.dataset.category.toLowerCase() ===
                categoryFromURL.toLowerCase()
        );

        if (categoryExists) {
            selectedCategory = Array.from(filterButtons).find(
                button =>
                    button.dataset.category.toLowerCase() ===
                    categoryFromURL.toLowerCase()
            ).dataset.category;
        }
    }

    // Memperbarui tombol kategori
    filterButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.category.toLowerCase() ===
            selectedCategory.toLowerCase()
        );
    });

    // Mengubah judul jika memilih program
    if (selectedProgram) {
        const workoutTitle = document.querySelector(".workout-heading h2");

        if (workoutTitle) {
            workoutTitle.textContent =
                `Gerakan ${selectedProgram.nama}`;
        }
    }
}


// Mengambil data latihan dari JSON
async function loadWorkouts() {
    try {
        const response = await fetch("data/latihan.json");

        if (!response.ok) {
            throw new Error("Data latihan tidak berhasil dimuat.");
        }

        workoutData = await response.json();

        readURLParameters();

        displayWorkouts();

    } catch (error) {
        workoutGrid.innerHTML = `
            <div class="workout-empty">
                <h3>Data tidak dapat dimuat</h3>
                <p>Pastikan file latihan.json tersedia di folder data.</p>
            </div>
        `;

        resultCount.textContent = "Gagal memuat data";
        console.error(error);
    }
}


// Menampilkan kartu latihan
function displayWorkouts() {

    const keyword = searchInput.value.toLowerCase().trim();

    let filteredWorkouts = workoutData;

    // Filter berdasarkan program
    if (selectedProgram) {
        filteredWorkouts = filteredWorkouts.filter(workout =>
            selectedProgram.latihan.includes(Number(workout.id))
        );
    }

    // Filter berdasarkan kategori dan pencarian
    filteredWorkouts = filteredWorkouts.filter(workout => {

        const matchSearch =
            workout.nama.toLowerCase().includes(keyword) ||
            workout.kategori.toLowerCase().includes(keyword) ||
            workout.otot.toLowerCase().includes(keyword);

        const matchCategory =
            selectedCategory === "Semua" ||
            workout.kategori.toLowerCase() ===
            selectedCategory.toLowerCase();

        return matchSearch && matchCategory;
    });

    // Jumlah latihan
    const totalLatihan = selectedProgram
        ? selectedProgram.latihan.length
        : workoutData.length;

    resultCount.textContent =
        `Menampilkan ${filteredWorkouts.length} dari ${totalLatihan} latihan`;

    // Jika latihan tidak ditemukan
    if (filteredWorkouts.length === 0) {

        workoutGrid.innerHTML = `
            <div class="workout-empty">
                <h3>Latihan tidak ditemukan</h3>
                <p>
                    Coba gunakan kata kunci atau kategori lainnya.
                </p>
            </div>
        `;

        return;
    }

    // Menampilkan kartu latihan
    workoutGrid.innerHTML = filteredWorkouts.map(workout => `
        <article class="workout-card">

            <div class="workout-image">
                <img
                    src="${workout.gambar}"
                    alt="${workout.nama}"
                    loading="lazy"
                    onerror="this.onerror=null; this.src='https://placehold.co/600x400/202820/A3E635?text=FitLife+Workout';"
                >

                <span class="workout-category">
                    ${workout.kategori}
                </span>
            </div>

            <div class="workout-card-content">

                <h3>${workout.nama}</h3>

                <p class="workout-description">
                    ${workout.deskripsi}
                </p>

                <div class="workout-meta">
                    <span>💪 ${workout.otot}</span>
                    <span>⏱ ${workout.durasi}</span>
                </div>

                <a
                    href="detail.html?id=${workout.id}${programIdFromURL ? `&program=${programIdFromURL}` : ""}"
                    class="workout-detail-button"
                >
                    Lihat Detail
                </a>

            </div>

        </article>
    `).join("");
}


// Pencarian latihan
searchInput.addEventListener("input", displayWorkouts);


// Filter kategori
filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        selectedCategory = this.dataset.category;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        displayWorkouts();
    });

});


// Menjalankan aplikasi
loadWorkouts();
