// Data Store
let coders = [
    {
        id: 1,
        name: "Santiago Arboleda",
        cohort: "Cohorte 5 - Clan Barranquilla",
        status: "pending",
        email: "santiago@example.com",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCPsAvkRIghOMqcK-_I-Q1ha8WhBBP8SWEjinN0kFVJ9tv1dB2WYlYT2KDNrlnAVbTZjrIsUhXqK_mWcJOaCYAtOZZD1f5yCgbxNZTAPDftfnOPQWeWDF4RYVR453O_2Qqi7_F-2oq2OlpCVn9I6YFrsLT8p3fMa3buNnl7U53LUb72ITCPs8y5kPzn7zTPGZaojLVqGmW2n1YAcy1wEcuc2Xrau4OIaS563O6vIOr665j-DV09TcDOQdxcbnAby7iN3yXJUUA8fB8"
    },
    {
        id: 2,
        name: "Valentina Restrepo",
        cohort: "Cohorte 5 - Clan Medellín",
        status: "sent",
        email: "valentina@example.com",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuqUuwQA6ZchR14QjdP_ltbCFe9tXzV8teC7qVaqAhoLWRBF2KV1joGgAnZSY3tTdWjG8Bn5LrrVqw199kCmBN4GcwLtzPOYWRJ0qfA2hQl8b0F4UC-T5wgr9bVsmOe90tHD9iZ7C4OhL39gAgLLgImz96nNHptE0aavWGuOQOYFeIwQf3oczYhazG51paNRoyYy_PmaHPX59yf8uG1yE8_HuZ2vWJi63XMMZi6BmVlDVGTUhHEX2fmRFASVoCj8jPqNCnUwKFlKk"
    },
    {
        id: 3,
        name: "Mateo Giraldo",
        cohort: "Cohorte 5 - Clan Barranquilla",
        status: "pending",
        email: "mateo@example.com",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBMlwvL41pkpll0RGCDwrctI1FQV76Hs8OTqNzg5JcbIYxllQ76iPealldsBDXjjYib8GTB_2GxFkJ-eUXuC44Hhx2qqir32b1CnJXQI25iXWBLOvdzpqN25t0oWca6_Qk7vhMHmuPlYVUhBTeloHLRMa9vSj6hOtvFJHDKt2LT7XFIYRLgV3ZveT17SezqZcM0iY8tnv6JHR1sGVjfXY2f3K8ThZ-gEIaiSSmZOt-Q0KCr1_9I3lot1m-QKzHPchpae_MTcuydnIc"
    },
    {
        id: 4,
        name: "Isabella López",
        cohort: "Cohorte 5 - Clan Cali",
        status: "pending",
        email: "isabella@example.com",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMJ5_-9gAj1eFeXtuvvHH5K_mFJcBrDrVFQ_QKPC2gMgqvM4yPGVWe-rHjaBE8waSXAh6jFHDrOAB2CnBkIKfL30oBiYH3ROWQl50n26UeaGqzjOuOIzGK9aZLPXvCRUJilWtO74BU-JFYkxhJNG2zC8lS6CsvW2xGKUAAVK7jXI31-kpZVdr0-br95NxmIKzQznIeNTQCo_vQXiPUgD5Ya-38DAeLg8EKLfL0lfsSunmqzY_q_r77ZkLTP5WDgmx6zgIzTjfSqZU"
    },
    {
        id: 5,
        name: "Daniel Moreno",
        cohort: "Cohorte 5 - Clan Medellín",
        status: "sent",
        email: "daniel@example.com",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAVUspnQDe6Rkm06LfmV9M88n8wcO7Q8dZcqdtgCLkC7MP4SLajmFbDZlUWaKmVlGGMsWQn8tI5HW15zo1RnSS9ivUONYOtnN-Mnq91B9_kmG8nTnBSYh3pcQmnUpAdE1CU2ajxkSRFX1qHlkbdWCCO2Ld3HmIY24Gq3GpxB1n66c7io_SncjL7yn5MfkimKbZRYIBe7koujrcqF-KH_gzI2PsxyMVeahLW-HSAivpL8AjOvOB6VxtBFBoGAZSvgMx-2v4TPBsxVXk"
    },
    {
        id: 6,
        name: "Camila Torres",
        cohort: "Cohorte 5 - Clan Barranquilla",
        status: "pending",
        email: "camila@example.com",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBCW_T5_ANH6Jb3HXNVTk8mBPLc7lREW2COzymGGw4zRDJHZXkaSBN2qiF2vgBbeVKg_Fy8m7hCiBPcj4Hd8JdpVtpOthQj5zAK1cuzOSW6DN0jxGNdodUUqXqC8r05Mjak8ZlKx2G9S1QxZKKqnL16pja5ktzlAQ11CYMH7W2hDJ6LIYw8BD5BWLTzJ_Qif9-Fr5g4deXvr3cVpzNCsNU4AG0HgxG6LkPQOKzmwqukak3VMYGJ1q1n4hvFy2Tyj-IEklzu0tCGA6o"
    }
];

let currentFilter = 'all';
let searchQuery = '';
let currentCoderId = null;

const dummyFormsUrl = 'https://forms.gle/your-form-link-here';

// DOM Elements
const grid = document.getElementById('coders-grid');
const searchInput = document.getElementById('search-input');
const filterTabs = document.querySelectorAll('.tab-btn');
const modalOverlay = document.getElementById('modal-overlay');
const closeModalBtn = document.getElementById('close-modal');
const modalBody = document.getElementById('modal-body');
const modalCoderName = document.getElementById('modal-coder-name');

// Metrics Elements
const metricTotal = document.getElementById('metric-total');
const metricPending = document.getElementById('metric-pending');
const metricJustified = document.getElementById('metric-justified');

// Initialize App
function init() {
    setDateHeader();
    renderCoders();
    updateMetrics();
    attachEventListeners();
}

function setDateHeader() {
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    const todayStr = new Date().toLocaleDateString('es-ES', options);
    const formattedDate = todayStr.charAt(0).toUpperCase() + todayStr.slice(1);
    document.getElementById('header-date').innerText = `Panel de Control - ${formattedDate}`;
}

// Render functions
function renderCoders() {
    grid.innerHTML = '';

    let filteredCoders = coders.filter(coder => {
        const matchesFilter = currentFilter === 'all' || coder.status === currentFilter;
        const matchesSearch = coder.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    if (filteredCoders.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full py-12 text-center text-on-surface-variant bg-surface-container-lowest rounded-xl">
                <span class="material-symbols-outlined text-4xl mb-2">sentiment_dissatisfied</span>
                <p class="font-bold">No se encontraron coders con estos filtros.</p>
            </div>
        `;
        return;
    }

    filteredCoders.forEach(coder => {
        const card = document.createElement('div');
        card.className = "bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-all group border border-transparent hover:border-outline-variant/20 flex flex-col";

        let statusBadge = '';
        let actionButton = '';

        if (coder.status === 'pending') {
            statusBadge = `
                <span class="flex items-center gap-1 px-3 py-1 rounded-full bg-[#f3f0ff] text-primary text-xs font-bold w-max">
                    <span class="material-symbols-outlined text-sm">schedule</span>
                    Pendiente
                </span>`;
            actionButton = `
                <button onclick="openModal(${coder.id})" class="mt-auto w-full flex items-center justify-center gap-2 py-3 bg-secondary hover:bg-secondary-container text-white rounded-xl font-bold transition-all active:scale-[0.98]">
                    <span class="material-symbols-outlined">mail</span> Enviar Correo
                </button>`;
        } else if (coder.status === 'sent') {
            statusBadge = `
                <span class="flex items-center gap-1 px-3 py-1 rounded-full bg-secondary-container text-secondary text-xs font-bold w-max">
                    <span class="material-symbols-outlined text-sm">check_circle</span>
                    Correo Enviado
                </span>`;
            actionButton = `
                <button onclick="openModal(${coder.id})" class="mt-auto w-full flex items-center justify-center gap-2 py-3 bg-surface-container-low text-secondary rounded-xl font-bold border border-secondary/20 hover:bg-secondary/10 transition-all active:scale-[0.98]">
                    <span class="material-symbols-outlined">verified</span> Revisar Reporte
                </button>`;
        } else if (coder.status === 'justified') {
            statusBadge = `
                <span class="flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold w-max">
                    <span class="material-symbols-outlined text-sm">done_all</span>
                    Falta Justificada
                </span>`;
            actionButton = `
                <button disabled class="mt-auto w-full flex items-center justify-center gap-2 py-3 bg-gray-100 text-gray-400 rounded-xl font-bold cursor-not-allowed">
                    <span class="material-symbols-outlined">task_alt</span> Completado
                </button>`;
        }

        card.innerHTML = `
            <div class="flex justify-between items-start mb-4">
                <img class="w-14 h-14 rounded-full object-cover shadow-sm" src="${coder.avatar}" alt="${coder.name}"/>
                <button class="text-on-surface-variant hover:text-primary transition-colors">
                    <span class="material-symbols-outlined">more_vert</span>
                </button>
            </div>
            <div class="mb-4">
                <h3 class="font-headline font-bold text-xl text-on-surface">${coder.name}</h3>
                <p class="text-on-surface-variant text-sm flex items-center gap-1 mt-1">
                    <span class="material-symbols-outlined text-xs">groups</span>
                    ${coder.cohort}
                </p>
            </div>
            <div class="flex items-center gap-2 mb-6">
                ${statusBadge}
            </div>
            ${actionButton}
        `;
        grid.appendChild(card);
    });
}

function updateMetrics() {
    metricTotal.innerText = coders.length;
    metricPending.innerText = coders.filter(c => c.status === 'pending').length;
    metricJustified.innerText = coders.filter(c => c.status === 'justified').length;
}

function attachEventListeners() {
    // Search
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderCoders();
    });

    // Filters
    filterTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            const filter = e.target.getAttribute('data-filter');
            currentFilter = filter;

            filterTabs.forEach(t => {
                t.classList.remove('active', 'bg-secondary', 'text-white', 'shadow-md');
                t.classList.add('inactive', 'text-on-surface-variant');
            });

            e.target.classList.remove('inactive', 'text-on-surface-variant');
            e.target.classList.add('active', 'bg-secondary', 'text-white', 'shadow-md');

            renderCoders();
        });
    });

    // Modal Closes
    closeModalBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
}

// Modal Logic
window.openModal = function (id) {
    currentCoderId = id;
    const coder = coders.find(c => c.id === id);
    modalCoderName.innerText = `Coder: ${coder.name} | ${coder.cohort}`;

    if (coder.status === 'pending') {
        modalBody.innerHTML = `
            <div class="bg-primary/5 p-4 rounded-xl border border-primary/20 mb-6">
                <p class="text-sm text-on-surface font-medium mb-2">Acción requerida:</p>
                <p class="text-sm text-on-surface-variant">Se enviará un correo automático pidiendo que adjunte pruebas de su ausencia mediante un formulario de Google Forms.</p>
            </div>
            <button onclick="sendEmailToCoder()" class="w-full flex items-center justify-center gap-2 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold transition-all shadow-md active:scale-[0.98]">
                <span class="material-symbols-outlined">send</span> Enviar Correo con Formulario
            </button>
        `;
    } else if (coder.status === 'sent') {
        modalBody.innerHTML = `
            <div class="bg-green-50 p-4 rounded-xl border border-green-200 mb-6">
                <p class="text-sm text-green-800 font-medium mb-2">Estado: Correo Enviado</p>
                <p class="text-sm text-green-700 mb-4">El correo ya fue enviado. Si el coder ya subió los soportes requeridos, puedes justificar su falta.</p>
                <a href="${dummyFormsUrl}" target="_blank" class="text-sm font-bold text-secondary flex items-center gap-1 hover:underline">
                    <span class="material-symbols-outlined text-sm">link</span> Ver respuestas en Forms
                </a>
            </div>
            <button onclick="markAsJustified()" class="w-full flex items-center justify-center gap-2 py-3 bg-[#4c1d95] hover:bg-[#3b1575] text-white rounded-xl font-bold transition-all shadow-md active:scale-[0.98]">
                <span class="material-symbols-outlined">verified</span> Marcar Falta como Justificada
            </button>
        `;
    }

    modalOverlay.classList.add('active');
}

window.closeModal = function () {
    modalOverlay.classList.remove('active');
    currentCoderId = null;
}

window.sendEmailToCoder = function () {
    const coder = coders.find(c => c.id === currentCoderId);
    const subject = encodeURIComponent("Riwi: Seguimiento de Inasistencia - Acción Requerida");
    const body = encodeURIComponent(
        `Hola ${coder.name},

Hemos notado que cuentas con una inasistencia reciente a las instalaciones de Riwi.
Por favor, asegúrate de adjuntar las pruebas de la justificación en el siguiente link para que podamos revisar y quitar tu falta:

Formulario de Soportes: ${dummyFormsUrl}

Saludos cordiales,
Equipo Riwi`
    );

    // Open mailto link
    window.location.href = `mailto:${coder.email}?subject=${subject}&body=${body}`;

    // Update local state
    coder.status = 'sent';

    closeModal();
    renderCoders();
    updateMetrics();
}

window.markAsJustified = function () {
    const coder = coders.find(c => c.id === currentCoderId);
    coder.status = 'justified';

    closeModal();
    renderCoders();
    updateMetrics();
}

// Boot
// Make sure DOM is fully loaded before initializing
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
