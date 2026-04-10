
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from "../../components/navbar/navbar";



interface StatCard {
  title: string;
  value: number | string;
  icon: string;
}

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent],
  templateUrl: './index.html',
  styleUrls: ['./index.css'],
})
export class LandingComponent {
  stats: StatCard[] = [
    { title: 'Active Listings', value: 120, icon: '🏠' },
    { title: 'Total Users', value: 450, icon: '👥' },
    { title: 'Monthly Sales', value: '$12,000', icon: '💰' },
    { title: 'New Messages', value: 23, icon: '✉️' },
  ];
}