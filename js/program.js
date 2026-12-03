
const programGrid = document.getElementById("programGrid");
const programCount = document.getElementById("programCount");

async function loadPrograms() {
    try {
        const response = await fetch("data/program.json");

        if (!response.ok) {
            throw new Error("Data program gagal dimuat.");
        }

        const programs = await response.json();

        programCount.textContent = `${programs.length} program tersedia`;

        programGrid.innerHTML = programs.map(program => `
            <article class="program-card">

                <div class="program-image">
                    <img
                        src="${program.gambar}"
                        alt="${program.nama}"
                        loading="lazy"
                        onerror="this.onerror=null; this.src='https://placehold.co/600x400/202820/A3E635?text=FitLife+Program';"
                    >

                    <span class="program-category">
                        ${program.kategori}
                    </span>
                </div>

                <div class="program-card-content">


                    <h3>${program.nama}</h3>

                    <p class="program-description">
                        ${program.deskripsi}
                    </p>

                    <div class="program-information">
                        <div>
                            <span>Fokus Latihan</span>
                            <strong>${program.fokus}</strong>
                        </div>

                        <div>
                            <span>Frekuensi</span>
                            <strong>${program.durasi}</strong>
                        </div>
                    </div>

                    <a
                        href="latihan.html?program=${encodeURIComponent(program.id)}"
                        class="program-detail-button"
                    >
                        Jelajahi Gerakan
                    </a>

                </div>

            </article>
        `).join("");

    } catch (error) {
        programCount.textContent = "Gagal memuat program";

        programGrid.innerHTML = `
            <div class="program-empty">
                <h3>Program tidak dapat dimuat</h3>
                <p>Pastikan file data/program.json tersedia.</p>
            </div>
        `;

        console.error(error);
    }
}

loadPrograms();
