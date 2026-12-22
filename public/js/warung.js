document.addEventListener('DOMContentLoaded', () => {

    // ======================================
    // 1. CUSTOM MODAL
    // ======================================

    const modal = document.getElementById('deleteModal');
    const deleteForm = document.getElementById('deleteForm');
    const deleteItemName = document.getElementById('deleteItemName');
    const cancelDelete = document.getElementById('cancelDelete');

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
    }

    // ======================================
    // 2. EVENT DELEGATION + closest()
    // ======================================

    document.addEventListener('click', (event) => {
        const deleteButton = event.target.closest('.delete-trigger');

        if (deleteButton && modal && deleteForm) {
            const id = deleteButton.dataset.id;
            const name = deleteButton.dataset.name;

            deleteForm.action = `/barang/hapus/${id}`;
            deleteItemName.textContent = name;

            modal.classList.add('show');
            modal.setAttribute('aria-hidden', 'false');
            return;
        }

        if (event.target.closest('#cancelDelete')) {
            closeModal();
        }

        if (event.target === modal) {
            closeModal();
        }
    });

    if (cancelDelete) {
        cancelDelete.addEventListener('click', closeModal);
    }

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeModal();
    });

    // ======================================
    // 3. REGEX VALIDATION REAL-TIME
    // ======================================

    const regexRules = {
        nama: /^[a-zA-Z0-9\s.,()\-]{2,50}$/,
        kategori: /^[a-zA-Z\s]{2,30}$/
    };

    // Event delegation untuk input validation
    document.addEventListener('input', (event) => {
        const input = event.target.closest('[data-validate]');
        if (!input) return;

        const rule = regexRules[input.dataset.validate];
        const message = input.parentElement.querySelector('.validation-message');

        if (!rule) return;

        const valid = rule.test(input.value.trim());

        input.classList.toggle('input-valid', valid);
        input.classList.toggle('input-invalid', !valid);

        if (message) {
            message.textContent = valid
                ? 'Format input sudah benar.'
                : 'Format input belum sesuai ketentuan.';
            message.classList.toggle('message-valid', valid);
            message.classList.toggle('message-invalid', !valid);
        }
    });

    // Mencegah submit jika Regex tidak valid
    document.querySelectorAll('.barang-form').forEach((form) => {
        form.addEventListener('submit', (event) => {
            let valid = true;

            form.querySelectorAll('[data-validate]').forEach((input) => {
                const rule = regexRules[input.dataset.validate];
                const isValid = rule && rule.test(input.value.trim());

                input.classList.toggle('input-valid', Boolean(isValid));
                input.classList.toggle('input-invalid', !isValid);

                if (!isValid) valid = false;
            });

            if (!form.checkValidity() || !valid) {
                event.preventDefault();
                form.reportValidity();
            }
        });
    });

    // ======================================
    // 4. LIVE DOM SEARCH TANPA RELOAD
    // ======================================

    const searchInput = document.getElementById('liveSearch');
    const table = document.getElementById('barangTable');
    const resultCount = document.getElementById('resultCount');
    const noResult = document.getElementById('noSearchResult');

    if (searchInput && table) {
        searchInput.addEventListener('input', () => {
            const keyword = searchInput.value.toLowerCase().trim();
            const rows = table.querySelectorAll('.barang-row');
            let visible = 0;

            rows.forEach((row) => {
                const text = row.dataset.search || row.textContent.toLowerCase();
                const match = text.includes(keyword);

                row.hidden = !match;

                if (match) {
                    visible++;
                    row.querySelector('td').textContent = visible;
                }
            });

            if (noResult) {
                noResult.hidden = visible !== 0;
            }

            if (resultCount) {
                resultCount.textContent = `Menampilkan ${visible} dari ${rows.length} barang`;
            }
        });
    }

    // ======================================
    // 5. TOAST NOTIFICATION
    // ======================================

    const toast = document.getElementById('successToast');

    if (toast) {
        setTimeout(() => {
            toast.classList.add('toast-hide');
        }, 3500);
    }

});
