/* ====================================================================
   SOUNDS
   Quiet 8-bit sounds, made by the browser. There are no audio files.
   Both pages load this file. Sound is off until someone turns it on.

   Sections: 1 Making sounds, 2 On and off, 3 Which control makes which sound
   ==================================================================== */


/* ====================================================================
   1. MAKING SOUNDS
   ==================================================================== */

const VOLUME = 0.1;   // 0 is silent and 1 is full volume, which is very loud

const audio = new AudioContext();

// One note. `delay` is how long to wait before it starts, in seconds.
function beep(pitch, length, delay = 0) {
    if (!soundOn) return;

    audio.resume();   // browsers keep sound off until the visitor clicks something
    const at = audio.currentTime + delay;

    const osc = audio.createOscillator();
    const volume = audio.createGain();

    osc.type = 'square';   // the buzzy, old computer sound
    osc.frequency.value = pitch;
    volume.gain.setValueAtTime(VOLUME, at);
    volume.gain.exponentialRampToValueAtTime(0.0001, at + length);   // fade out, so it does not pop

    osc.connect(volume);
    volume.connect(audio.destination);

    osc.start(at);
    osc.stop(at + length);
}

// Each note is [pitch, length, delay]. On and open go up. Off and close go down.
const SOUNDS = {
    tick: [[880, 0.035, 0]],
    untick: [[587, 0.035, 0]],
    open: [[440, 0.05, 0], [660, 0.06, 0.05]],
    close: [[660, 0.05, 0], [440, 0.06, 0.05]],
    tab: [[523, 0.04, 0], [784, 0.05, 0.04]],
    page: [[392, 0.04, 0], [523, 0.04, 0.04], [659, 0.06, 0.08]],
    back: [[659, 0.04, 0], [523, 0.04, 0.04], [392, 0.06, 0.08]],
    clear: [[784, 0.04, 0], [523, 0.04, 0.04], [330, 0.07, 0.08]],
};

function play(name) {
    for (const [pitch, length, delay] of SOUNDS[name]) {
        beep(pitch, length, delay);
    }
}


/* ====================================================================
   2. ON AND OFF
   ==================================================================== */

let soundOn = localStorage.getItem('sound') === 'on';
const soundButton = document.querySelector('#sound');

function showSound() {
    soundButton.textContent = soundOn ? 'Sound on' : 'Sound off';
    soundButton.setAttribute('aria-pressed', soundOn);
}
showSound();

soundButton.addEventListener('click', () => {
    soundOn = !soundOn;
    localStorage.setItem('sound', soundOn ? 'on' : 'off');
    showSound();
});


/* ====================================================================
   3. WHICH CONTROL MAKES WHICH SOUND
   This runs after the control has done its own work, so it can look at
   the result: is the button pressed now, or is the panel open now?
   ==================================================================== */

function soundFor(control) {
    if (control.matches('a')) {
        if (control.host !== location.host) return null;   // links to other sites stay silent
        return control.pathname.endsWith('character.html') ? 'page' : 'back';
    }
    if (control.matches('#clear-all')) return 'clear';
    if (control.matches('#sound, .show-box, .show-comic, #spec-tabs button')) return 'tab';
    if (control.matches('.tag')) return 'untick';   // clicking a tag removes it
    if (control.matches('input')) return control.checked ? 'tick' : 'untick';
    if (control.hasAttribute('aria-expanded')) {
        return control.getAttribute('aria-expanded') === 'true' ? 'open' : 'close';
    }
    if (control.hasAttribute('aria-pressed')) {
        return control.getAttribute('aria-pressed') === 'true' ? 'tick' : 'untick';
    }
    return 'tick';   // anything else, such as "Show more"
}

document.addEventListener('click', (event) => {
    const control = event.target.closest('button, a, input[type=checkbox]');
    if (!control || !soundOn) return;

    const name = soundFor(control);
    if (!name) return;
    play(name);

    // Leaving the page would cut the sound off, so wait a moment before following a link.
    // Clicks that open a new tab are left alone.
    const newTab = event.metaKey || event.ctrlKey || event.shiftKey;
    if (control.matches('a') && !newTab) {
        event.preventDefault();
        setTimeout(() => { location.href = control.href; }, 150);
    }
});

// Sort by is a drop-down, so it has no click to listen for.
document.querySelector('#sort')?.addEventListener('change', () => play('tab'));