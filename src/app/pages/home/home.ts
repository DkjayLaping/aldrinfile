import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface House {
  name: string;
  location: string;
  price: number;
  rooms: number;
  images: string[]; // multiple images
  description: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  searchQuery = '';
  selectedHouse: House | null = null;
  currentImageIndex = 0;

  houses: House[] = [
    {
      name: 'Modern Villa',
      location: 'City A',
      price: 100000,
      rooms: 3,
      images: [
        'assets/house1.jpg',
        'assets/house1-2.jpg',
        'assets/house1-3.jpg'
      ],
      description: 'Beautiful modern villa with garden and parking.'
    },
    {
      name: 'Luxury House',
      location: 'City B',
      price: 150000,
      rooms: 4,
      images: [
        'assets/house2.jpg',
        'assets/house2-2.jpg',
        'assets/house2-3.jpg'
      ],
      description: 'Luxury house with pool and premium design.'
    }
  ];

  filteredHouses() {
    return this.houses.filter(house =>
      house.location.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  openHouse(house: House) {
    this.selectedHouse = house;
    this.currentImageIndex = 0; // start at first image
  }

  closeModal() {
    this.selectedHouse = null;
  }

  nextImage() {
    if (!this.selectedHouse) return;
    this.currentImageIndex =
      (this.currentImageIndex + 1) % this.selectedHouse.images.length;
  }

  prevImage() {
    if (!this.selectedHouse) return;
    this.currentImageIndex =
      (this.currentImageIndex - 1 + this.selectedHouse.images.length) %
      this.selectedHouse.images.length;
  }
}