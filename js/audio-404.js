const audioSrc = "assets/mus/mus_empty_room.ogg";
const AUDIO_PITCH = 0.95;
const audio = new Audio();
audio.src = audioSrc;
audio.preservesPitch = false;
audio.playbackRate = AUDIO_PITCH;
audio.loop = true;
void audio.play();

window.addEventListener('click', () => {
    if (audio.paused) {
        void audio.play();
    }
}, { once: true });