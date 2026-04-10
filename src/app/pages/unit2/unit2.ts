import { Component } from '@angular/core';

@Component({
  selector: 'app-unit2',
  templateUrl: './unit2.html'
})
export class Unit2Component {
  currentImageIndex = 0;

  images = [
    'assets/u1-1.jpg',
    'assets/u1-2.jpg',
    'assets/u1-3.jpg'
  ];

  nextImage() {
    this.currentImageIndex =
      (this.currentImageIndex + 1) % this.images.length;
  }

  prevImage() {
    this.currentImageIndex =
      (this.currentImageIndex - 1 + this.images.length) %
      this.images.length;
  }
}