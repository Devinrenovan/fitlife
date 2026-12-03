
const detailContent = document.getElementById("detailContent");

async function loadWorkoutDetail() {
    try {
        const params = new URLSearchParams(window.location.search);

        const workoutId = Number(params.get("id"));
        const programId = params.get("program");

        if (!Number.isInteger(workoutId) || workoutId <= 0) {
            throw new Error("ID latihan tidak valid.");
        }

        const response = await fetch("data/latihan.json");

        if (!response.ok) {
            throw new Error("Data latihan gagal dimuat.");
        }

        const workouts = await response.json();
        const workout = workouts.find(item => item.id === workoutId);

        if (!workout) {
            throw new Error("Latihan tidak ditemukan.");
        }

        if (!workout.panduan) {
            throw new Error("Panduan tingkat kesulitan belum tersedia.");
        }

        const backURL = programId
            ? `latihan.html?program=${encodeURIComponent(programId)}`
            : "latihan.html";

        const backText = programId
            ? "← Kembali ke Program Latihan"
            : "← Lihat Latihan Lainnya";

        document.title = `${workout.nama} - FitLife`;

        detailContent.innerHTML = `
            <div class="detail-workout-image">
                <img
                    src="${workout.gambar}"
                    alt="${workout.nama}"
                    onerror="this.onerror=null; this.src='https://placehold.co/900x600/202820/A3E635?text=FitLife+Workout';"
                >
            </div>

            <div class="detail-workout-info">

                <span class="detail-category">
                    ${workout.kategori}
                </span>

                <h1>${workout.nama}</h1>

                <p class="detail-description">
                    ${workout.deskripsi}
                </p>

                <div class="detail-information">
                    <div class="detail-information-card">
                        <span>Otot yang Dilatih</span>
                        <strong>${workout.otot}</strong>
                    </div>
                </div>

                <section class="difficulty-section">

                    <h2>Pilih Tingkat Kesulitan</h2>

                    <p class="difficulty-subtitle">
                        Sesuaikan target latihan dengan kemampuan Anda.
                    </p>

                    <div class="difficulty-options">

                        <button type="button"
                            class="difficulty-button active"
                            data-level="pemula">
                            <span class="difficulty-dot beginner"></span>
                            Pemula
                        </button>

                        <button type="button"
                            class="difficulty-button"
                            data-level="menengah">
                            <span class="difficulty-dot intermediate"></span>
                            Menengah
                        </button>

                        <button type="button"
                            class="difficulty-button"
                            data-level="lanjutan">
                            <span class="difficulty-dot advanced"></span>
                            Lanjutan
                        </button>

                    </div>

                    <div class="difficulty-result" id="difficultyResult">
                    </div>

                </section>

                <section class="video-tutorial-section">

                    <div class="video-tutorial-info">
                        <span class="video-tutorial-icon">▶</span>

                        <div>
                            <h3>Contoh Gerakan</h3>
                            <p>
                                Lihat video tutorial untuk memahami
                                teknik gerakan yang benar.
                            </p>
                        </div>
                    </div>

                    ${
                        workout.videoId
                        ? `
                            <button
                                type="button"
                                class="video-tutorial-button"
                                id="openVideoButton">
                                <span>▶</span>
                                Tonton Contoh Gerakan
                            </button>
                        `
                        : `
                            <p class="video-unavailable">
                                Video tutorial untuk latihan ini
                                sedang dipersiapkan.
                            </p>
                        `
                    }

                </section>

                <div class="detail-tips">
                    <h3>Tips Melakukan Latihan</h3>
                    <p>
                        Lakukan gerakan dengan teknik yang benar.
                        Sesuaikan intensitas latihan dengan kemampuan
                        tubuh dan jangan lupa melakukan pemanasan
                        sebelum memulai latihan.
                    </p>
                </div>

                <div class="variation-note">
                    <span class="variation-note-title">
                        <span>ⓘ</span> Catatan Variasi Latihan
                    </span>

                    <p>${workout.catatanVariasi || ""}</p>
                </div>

                <a href="${backURL}" class="detail-back-button">
                    ${backText}
                </a>

            </div>

            <div class="video-modal" id="videoModal"
                aria-hidden="true">

                <div class="video-modal-content">

                    <div class="video-modal-header">
                        <div>
                            <h3>Contoh Gerakan ${workout.nama}</h3>
                            <p>Video tutorial FitLife</p>
                        </div>

                        <button
                            type="button"
                            class="video-modal-close"
                            id="closeVideoButton"
                            aria-label="Tutup video">
                            ×
                        </button>
                    </div>

                    <div class="video-frame-container"
                        id="workoutVideoContainer">
                    </div>

                    <p class="video-modal-caption">
                        Perhatikan posisi tubuh dan teknik gerakan
                        sebelum mencoba latihan.
                    </p>

                </div>
            </div>
        `;

        // ==================================
        // PENGATURAN TINGKAT KESULITAN
        // ==================================

        const difficultyButtons =
            detailContent.querySelectorAll(".difficulty-button");

        const difficultyResult =
            document.getElementById("difficultyResult");

        function updateDifficulty(level) {
            const guide = workout.panduan[level];

            if (!guide) return;

            difficultyButtons.forEach(button => {
                button.classList.toggle(
                    "active",
                    button.dataset.level === level
                );
            });

            const target = guide.set > 1
                ? `${guide.set} set × ${guide.jumlah} ${guide.satuan}`
                : `${guide.jumlah} ${guide.satuan}`;

            difficultyResult.innerHTML = `
                <div class="difficulty-result-header">
                    <span>Target Latihan</span>
                    <strong class="difficulty-level-label ${level}">
                        ${level.charAt(0).toUpperCase() + level.slice(1)}
                    </strong>
                </div>

                <div class="difficulty-target">
                    <strong>${target}</strong>
                    <span>Target setiap latihan</span>
                </div>

                <div class="difficulty-extra">

                    <div class="difficulty-extra-card">
                        <span>Jumlah Set</span>
                        <strong>${guide.set} Set</strong>
                    </div>

                    <div class="difficulty-extra-card">
                        <span>Waktu Istirahat</span>
                        <strong>${guide.istirahat}</strong>
                    </div>

                </div>
            `;
        }

        difficultyButtons.forEach(button => {
            button.addEventListener("click", () => {
                updateDifficulty(button.dataset.level);
            });
        });

        updateDifficulty("pemula");

        // ==================================
        // PENGATURAN VIDEO YOUTUBE DAN LOKAL
        // ==================================

        const videoModal = document.getElementById("videoModal");

        const videoContainer =
            document.getElementById("workoutVideoContainer");

        const openVideoButton =
            document.getElementById("openVideoButton");

        const closeVideoButton =
            document.getElementById("closeVideoButton");

        function isLocalVideo(source) {
            return /\.(mp4|webm|ogg)(?:[?#].*)?$/i.test(source);
        }

        function openVideo() {
            if (!workout.videoId) return;

            const videoSource = workout.videoId.trim();

            if (!videoSource) return;

            // Bersihkan pemutar sebelumnya
            videoContainer.innerHTML = "";

            if (isLocalVideo(videoSource)) {

                // VIDEO LOKAL: MP4, WEBM, OGG
                const video = document.createElement("video");

                video.controls = true;
                video.autoplay = true;
                video.playsInline = true;
                video.preload = "metadata";

                const source = document.createElement("source");
                source.src = videoSource;

                if (/\.mp4(?:[?#].*)?$/i.test(videoSource)) {
                    source.type = "video/mp4";
                } else if (/\.webm(?:[?#].*)?$/i.test(videoSource)) {
                    source.type = "video/webm";
                } else if (/\.ogg(?:[?#].*)?$/i.test(videoSource)) {
                    source.type = "video/ogg";
                }

                video.appendChild(source);

                video.addEventListener("error", () => {
                    const message = document.createElement("p");
                    message.className = "video-unavailable";
                    message.textContent =
                        "Video lokal gagal diputar. Periksa lokasi dan format file video.";
                    videoContainer.replaceChildren(message);
                });

                videoContainer.appendChild(video);

            } else {

                // VIDEO YOUTUBE
                const iframe = document.createElement("iframe");

                iframe.title = `Video tutorial ${workout.nama}`;
                iframe.src =
                    `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoSource)}?autoplay=1&rel=0`;

                iframe.allow =
                    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

                iframe.referrerPolicy =
                    "strict-origin-when-cross-origin";

                iframe.allowFullscreen = true;

                videoContainer.appendChild(iframe);
            }

            videoModal.classList.add("active");
            videoModal.setAttribute("aria-hidden", "false");

            document.body.classList.add("video-modal-open");
        }

        function closeVideo() {
            videoModal.classList.remove("active");
            videoModal.setAttribute("aria-hidden", "true");

            // Menghapus pemutar agar video dan audio berhenti
            videoContainer.innerHTML = "";

            document.body.classList.remove("video-modal-open");
        }

        if (openVideoButton) {
            openVideoButton.addEventListener("click", openVideo);
        }

        closeVideoButton.addEventListener("click", closeVideo);

        videoModal.addEventListener("click", event => {
            if (event.target === videoModal) {
                closeVideo();
            }
        });

        document.addEventListener("keydown", event => {
            if (
                event.key === "Escape" &&
                videoModal.classList.contains("active")
            ) {
                closeVideo();
            }
        });

    } catch (error) {
        detailContent.innerHTML = `
            <div class="detail-not-found">
                <h2>Latihan Tidak Ditemukan</h2>
                <p>${error.message}</p>

                <a href="latihan.html" class="detail-back-button">
                    Kembali ke Katalog
                </a>
            </div>
        `;

        console.error(error);
    }
}

loadWorkoutDetail();
