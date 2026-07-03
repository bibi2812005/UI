class Flashcard {
  constructor() {
    this.studyCard = document.getElementById('studyCard');
    this.flipCardBtn = document.getElementById('flipCardBtn');
    this.prevCardBtn = document.getElementById('prevCard');
    this.nextCardBtn = document.getElementById('nextCard');
    this.currentCardIdx = 0;

    this.init();
  }

  init() {
    if (this.studyCard) {
      this.studyCard.addEventListener('click', () => this.flipCard());
    }
    if (this.flipCardBtn) {
      this.flipCardBtn.addEventListener('click', () => this.flipCard());
    }
    if (this.prevCardBtn) {
      this.prevCardBtn.addEventListener('click', () => this.prevCard());
    }
    if (this.nextCardBtn) {
      this.nextCardBtn.addEventListener('click', () => this.nextCard());
    }
  }

  flipCard() {
    if (this.studyCard) {
      this.studyCard.classList.toggle('flipped');
    }
  }

  renderFlashcard() {
    if (!this.studyCard || !flashcardsData || flashcardsData.length === 0) return;
    const card = flashcardsData[this.currentCardIdx];
    this.studyCard.classList.remove('flipped');
    
    setTimeout(() => {
      const faceH3 = this.studyCard.querySelector('.flashcard-face h3');
      const backP = this.studyCard.querySelector('.flashcard-back p');
      const backH3 = this.studyCard.querySelector('.flashcard-back h3');
      
      if (faceH3) faceH3.textContent = card.q;
      if (backP) backP.textContent = card.a;
      if (backH3) backH3.textContent = "Đáp án";
    }, 250);
  }

  prevCard() {
    if (!flashcardsData) return;
    this.currentCardIdx = (this.currentCardIdx - 1 + flashcardsData.length) % flashcardsData.length;
    this.renderFlashcard();
  }

  nextCard() {
    if (!flashcardsData) return;
    this.currentCardIdx = (this.currentCardIdx + 1) % flashcardsData.length;
    this.renderFlashcard();
  }
}
