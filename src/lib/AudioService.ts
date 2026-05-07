export class AudioService {
  private static synth = window.speechSynthesis;
  private static correctSound = new Audio("https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3");
  private static wrongSound = new Audio("https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3");
  private static applauseSound = new Audio("https://assets.mixkit.co/active_storage/sfx/2017/2017-preview.mp3");

  static speak(text: string) {
    if (this.synth.speaking) {
      this.synth.cancel();
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ko-KR";
    utterance.rate = 0.8;
    this.synth.speak(utterance);
  }

  static playCorrect() {
    this.correctSound.currentTime = 0;
    this.correctSound.play().catch(() => {});
  }

  static playWrong() {
    this.wrongSound.currentTime = 0;
    this.wrongSound.play().catch(() => {});
  }

  static playApplause() {
    this.applauseSound.currentTime = 0;
    this.applauseSound.play().catch(() => {});
  }
}
