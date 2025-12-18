const materias = [
    // 1er Semestre 
    { id: "INF-111", nombre: "Programación I", pre: [], sem: 1 },
    { id: "INF-112", nombre: "Fundamentos Digitales", pre: [], sem: 1 },
    { id: "INF-113", nombre: "Programación Web I", pre: [], sem: 1 },
    { id: "INF-114", nombre: "Álgebra", pre: [], sem: 1 },
    { id: "INF-115", nombre: "Cálculo I", pre: [], sem: 1 },
    { id: "INF-116", nombre: "Física", pre: [], sem: 1 },

    // 2do Semestre 
    { id: "INF-121", nombre: "Programación II", pre: ["INF-111"], sem: 2 },
    { id: "INF-122", nombre: "Programación Web II", pre: ["INF-113"], sem: 2 },
    { id: "INF-123", nombre: "Electrónica General I", pre: ["INF-112", "INF-116"], sem: 2 },
    { id: "INF-124", nombre: "Estadística I", pre: ["INF-114"], sem: 2 },
    { id: "INF-125", nombre: "Álgebra Lineal", pre: ["INF-114"], sem: 2 },
    { id: "INF-126", nombre: "Cálculo II", pre: ["INF-115"], sem: 2 },

    // 3er Semestre 
    { id: "INF-131", nombre: "Programación III", pre: ["INF-121"], sem: 3 },
    { id: "INF-132", nombre: "Base de Datos I", pre: ["INF-121"], sem: 3 },
    { id: "INF-133", nombre: "Programación Web III", pre: ["INF-111", "INF-122"], sem: 3 },
    { id: "INF-134", nombre: "Estadística II", pre: ["INF-124"], sem: 3 },
    { id: "INF-135", nombre: "Sistemas Operativos", pre: ["INF-121"], sem: 3 },
    { id: "TRA-136", nombre: "Metodología Inv.", pre: ["INF-124", "INF-125"], sem: 3 },

    // 4to Semestre 
    { id: "INF-241", nombre: "Análisis y Diseño Sist. I", pre: ["INF-132"], sem: 4 },
    { id: "INF-242", nombre: "Redes I", pre: ["INF-135"], sem: 4 },
    { id: "INF-243", nombre: "Investigación Operativa I", pre: ["INF-134"], sem: 4 },
    { id: "INF-244", nombre: "Introd. a la Robótica", pre: ["INF-123", "INF-124"], sem: 4 },
    { id: "INF-245", nombre: "Progr. Disp. Móviles I", pre: ["INF-131", "INF-133"], sem: 4 },
    { id: "INF-246", nombre: "Fund. Diseño y Animación", pre: ["INF-125", "INF-133"], sem: 4 },

    // 5to Semestre 
    { id: "INF-251", nombre: "Progr. Disp. Móviles II", pre: ["INF-245"], sem: 5 },
    { id: "INF-252", nombre: "Base de Datos II", pre: ["INF-132"], sem: 5 },
    { id: "INF-253", nombre: "Análisis y Diseño Sist. II", pre: ["INF-241"], sem: 5 },
    { id: "INF-254", nombre: "Ingeniería de Software I", pre: ["INF-241"], sem: 5 },
    { id: "TRA-256", nombre: "Legislación y Ética", pre: ["VENCER_3"], sem: 5 },

    // 6to Semestre 
    { id: "INF-261", nombre: "Base de Datos III", pre: ["INF-252"], sem: 6 },
    { id: "INF-262", nombre: "Ingeniería de Software II", pre: ["INF-254"], sem: 6 },
    { id: "INF-263", nombre: "Des. Aplicaciones Multi.", pre: ["INF-246"], sem: 6 },
    { id: "INF-264", nombre: "Emp. e Innovación Tec.", pre: ["TRA-256"], sem: 6 },

    // 7mo y 8vo 
    { id: "INF-371", nombre: "Seguridad", pre: ["INF-242"], sem: 7 },
    { id: "INF-372", nombre: "Inteligencia Artificial", pre: ["INF-261"], sem: 7 },
    { id: "INF-382", nombre: "Ing. Software III", pre: ["INF-262"], sem: 8 },
    { id: "TRA-374", nombre: "Práctica Profesional", pre: ["VENCER_5"], sem: 8 },
    { id: "INF-383", nombre: "Taller de Graduación", pre: ["VENCER_6"], sem: 8 }
];

let passedMaterias = JSON.parse(localStorage.getItem('malla_progreso')) || [];

function initMalla() {
    const grid = document.getElementById('malla-grid');
    grid.innerHTML = '';
    
    let currentSem = 0;

    materias.forEach(m => {
        if (m.sem !== currentSem) {
            currentSem = m.sem;
            const label = document.createElement('div');
            label.className = 'semestre-label';
            label.innerText = `SEMESTRE ${currentSem}`;
            grid.appendChild(label);
        }

        const card = document.createElement('div');
        card.className = `materia-card ${checkAvailable(m) ? 'available' : ''} ${passedMaterias.includes(m.id) ? 'passed' : ''}`;
        card.id = m.id;
        card.innerHTML = `<h3>${m.id}</h3><p>${m.nombre}</p>`;
        
        card.onclick = () => toggleMateria(m.id);
        grid.appendChild(card);
    });

    updateProgress();
}

function checkAvailable(materia) {
    if (materia.pre.length === 0) return true;

    const specialPre = materia.pre.find(p => p.startsWith("VENCER_"));
    if (specialPre) {
        const semToVencer = parseInt(specialPre.split("_")[1]);
        const materiasDelSemestre = materias.filter(m => m.sem === semToVencer);
        return materiasDelSemestre.every(m => passedMaterias.includes(m.id));
    }

    return materia.pre.every(id => passedMaterias.includes(id));
}

function toggleMateria(id) {
    const materia = materias.find(m => m.id === id);
    if (!checkAvailable(materia) && !passedMaterias.includes(id)) return;

    if (passedMaterias.includes(id)) {
        passedMaterias = passedMaterias.filter(mId => mId !== id);
        cleanDependencies();
    } else {
        passedMaterias.push(id);
    }

    localStorage.setItem('malla_progreso', JSON.stringify(passedMaterias));
    initMalla();
}

function cleanDependencies() {
    let changed = true;
    while(changed) {
        changed = false;
        passedMaterias = passedMaterias.filter(id => {
            const m = materias.find(mat => mat.id === id);
            if (checkAvailable(m)) return true;
            changed = true;
            return false;
        });
    }
}

function updateProgress() {
    const total = materias.length;
    const current = passedMaterias.length;
    const percent = Math.round((current / total) * 100);
    
    const bar = document.getElementById('progress-bar');
    bar.style.width = `${percent}%`;
    bar.innerText = `${percent}%`;
    
    document.getElementById('stats').innerText = `Avance: ${current} / ${total} materias (${percent}%)`;
}

document.getElementById('reset-btn').onclick = () => {
    if(confirm("¿Seguro que quieres resetear todo tu progreso?")) {
        passedMaterias = [];
        localStorage.removeItem('malla_progreso');
        initMalla();
    }
};

document.getElementById('toggle-theme').onclick = () => {
    document.body.classList.toggle('light-mode');
};

initMalla();