const reasons = [
    "Weil ich bei dir zum ersten Mal das Gefühl habe, meine Gefühle wirklich zeigen zu dürfen – so sicher wie zuhause an Heiligabend.",
    "Weil du mich mit all meinen Fehlern annimmst, wie ein Weihnachtsbaum mit schief hängenden Kugeln – trotzdem schön, weil er unser ist.",
    "Weil du mich motivierst, jeden Tag ein bisschen besser zu werden – wie ein Adventskalender, der Schritt für Schritt schöner wird.",
    "Weil ich dank dir meine Ziele nicht aus den Augen verliere – du bist für mich wie der Stern, dem man in der Weihnachtsnacht folgt.",
    "Weil du jede meiner verrückten Ideen unterstützt, als wären es Weihnachtswunder, die einfach wahr werden können.",
    "Weil du mich aus jedem Loch rausziehst, so wie man jemanden an die Hand nimmt und gemeinsam durch den kalten Winter geht.",
    "Weil sich mit dir selbst die dunkelsten Wintertage warm und hell anfühlen.",
    "Weil du mein Herz schneller schlagen lässt als jedes Geschenk, das unter einem Weihnachtsbaum liegen könnte.",
    "Weil ich mit dir lieber Plätzchen backe und lache, als irgendwo anders auf der Welt zu sein.",
    "Weil jede Nachricht von dir sich anfühlt wie ein kleines Türchen im Adventskalender, das meinen Tag besser macht.",
    "Weil du selbst im größten Chaos Ruhe in mich bringst – wie leise fallender Schnee, der alles ein bisschen friedlicher macht.",
    "Weil ich mich neben dir so geborgen fühle, als würde ich in eine warme Decke eingekuschelt vor dem Kamin sitzen.",
    "Weil du an mich glaubst, auch wenn ich es manchmal selbst nicht tue – wie ein Kind, das nie aufhört an Wunder zu glauben.",
    "Weil du aus normalen Momenten kleine Weihnachtsmomente machst – voller Lichter, Wärme und Liebe, auch ohne Deko.",
    "Weil du mir das Gefühl gibst, angekommen zu sein, egal wo wir sind – du bist mein Zuhause, nicht der Ort.",
    "Weil dein Lachen für mich heller strahlt als jede Lichterkette in der Stadt.",
    "Weil du mir zeigst, dass echte Liebe nicht perfekt sein muss, sondern ehrlich – so wie eine selbstgebackene, leicht schiefe Plätzchenform.",
    "Weil ich mich auf jede gemeinsame Zukunftsvorstellung mit dir freue, als würden wir unser eigenes Weihnachtsmärchen schreiben.",
    "Weil du mich in meinen schwächsten Momenten hältst, so selbstverständlich wie man jemandem im Winter seine Jacke leiht.",
    "Weil du meine schlechten Tage nicht wegredest, sondern sie mit Geduld und Liebe ein bisschen heller machst.",
    "Weil ich mit dir wieder gelernt habe, mich auf Dinge zu freuen – wie früher als Kind auf den 24. Dezember.",
    "Weil du mir zeigst, dass Liebe nicht laut sein muss, sondern oft leise ist – wie das Flackern einer Adventskerze.",
    "Weil ich mit dir zusammen an uns glaube – nicht nur an Weihnachten, sondern an jedem einzelnen Tag.",
    "Weil du das schönste Geschenk bist, das ich jemals bekommen habe – und ich dich jedesmal aufs neue gerne Auspacke."
];

// DOM-Elemente
const calendarGrid = document.getElementById('calendarGrid');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalButton = document.getElementById('modalButton');
const modalTitle = document.getElementById('modalTitle');
const dayNumber = document.getElementById('dayNumber');
const modalText = document.getElementById('modalText');

// Türchen erstellen und zufällig positionieren
function createDoors() {
    // Mobile Erkennung
    const isMobile = window.innerWidth <= 768;
    const isSmallMobile = window.innerWidth <= 480;
    
    // Türchen-Größe basierend auf Gerät
    const doorSize = isSmallMobile ? 70 : isMobile ? 80 : 80;
    const padding = isMobile ? 20 : 100; // Weniger Padding auf mobil
    const minDistance = isMobile ? 90 : 100; // Mindestabstand zwischen Türchen
    
    const usedPositions = []; // Um Überlappungen zu vermeiden
    
    // Header-Höhe berücksichtigen
    const header = document.querySelector('header');
    const headerHeight = header ? header.offsetHeight + 40 : 150;
    
    // Viewport-Größe ermitteln (tatsächliche Größe, nicht Minimum)
    const viewport = {
        width: window.innerWidth,
        height: window.innerHeight
    };
    
    // Verfügbarer Bereich für Türchen (nach Header)
    const availableHeight = viewport.height - headerHeight;
    const maxX = Math.max(viewport.width - doorSize - padding, doorSize);
    const maxY = Math.max(availableHeight - doorSize - padding, doorSize);
    
    // Für mobile Geräte: Höhere Verteilung, damit man scrollen kann
    const distributionHeight = isMobile ? availableHeight * 2.5 : availableHeight;
    
    // Funktion zum Prüfen, ob Position zu nah an anderen Türchen ist
    const isPositionValid = (x, y, minDist = minDistance) => {
        for (const pos of usedPositions) {
            const distance = Math.sqrt(
                Math.pow(x - pos.x, 2) + Math.pow(y - pos.y, 2)
            );
            if (distance < minDist) {
                return false;
            }
        }
        return true;
    };
    
    // Funktion zum Finden einer gültigen Position
    const findValidPosition = () => {
        let attempts = 0;
        let x, y;
        let currentMinDistance = minDistance;
        
        do {
            x = padding + Math.random() * maxX;
            y = headerHeight + padding + Math.random() * (distributionHeight - padding);
            attempts++;
            
            // Nach vielen Versuchen die Mindestdistanz schrittweise reduzieren
            if (attempts > 100) {
                currentMinDistance = minDistance * 0.7;
            }
            if (attempts > 200) {
                currentMinDistance = minDistance * 0.5;
            }
            if (attempts > 300) {
                // Notfall: Position akzeptieren
                return { x, y, valid: true };
            }
        } while (!isPositionValid(x, y, currentMinDistance));
        
        return { x, y, valid: true };
    };
    
    for (let i = 1; i <= 24; i++) {
        const door = document.createElement('div');
        door.className = 'door';
        door.textContent = i;
        door.dataset.day = i;
        
        // Zufällige Position finden
        const position = findValidPosition();
        // Auf mobilen Geräten weniger Rotation für bessere Lesbarkeit
        const maxRotation = isMobile ? 10 : 15;
        const rotation = (Math.random() - 0.5) * maxRotation;
        
        door.style.left = position.x + 'px';
        door.style.top = position.y + 'px';
        door.style.transform = `rotate(${rotation}deg)`;
        
        // Position speichern
        usedPositions.push({ x: position.x, y: position.y });
        
        door.addEventListener('click', () => openDoor(i));
        
        calendarGrid.appendChild(door);
    }
    
    // Container-Höhe anpassen, damit man scrollen kann
    const totalHeight = isMobile ? headerHeight + distributionHeight + 100 : viewport.height + 200;
    calendarGrid.style.minHeight = totalHeight + 'px';
}

// Bei Fenstergrößenänderung neu positionieren (nur bei großen Änderungen)
let resizeTimeout;
let lastWidth = window.innerWidth;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        const currentWidth = window.innerWidth;
        // Nur neu positionieren, wenn sich die Breite deutlich geändert hat (z.B. Orientierungswechsel)
        if (Math.abs(currentWidth - lastWidth) > 200) {
            const doors = document.querySelectorAll('.door');
            doors.forEach(door => door.remove());
            createDoors();
            lastWidth = currentWidth;
        }
    }, 300);
});

// Türchen öffnen
function openDoor(day) {
    const door = document.querySelector(`[data-day="${day}"]`);
    
    // Türchen als geöffnet markieren
    door.classList.add('opened');
    
    // Modal anzeigen
    dayNumber.textContent = day;
    modalText.textContent = reasons[day - 1];
    modalOverlay.classList.add('active');
    
    // Scroll nach oben im Modal
    const modalContent = modalOverlay.querySelector('.modal-content');
    modalContent.scrollTop = 0;
}

// Modal schließen
function closeModal() {
    modalOverlay.classList.remove('active');
}

// Event Listener
modalClose.addEventListener('click', closeModal);
modalButton.addEventListener('click', closeModal);

// Modal schließen beim Klick auf Overlay
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeModal();
    }
});

// ESC-Taste zum Schließen
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeModal();
    }
});

// Initialisierung
createDoors();

