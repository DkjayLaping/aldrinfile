import { Component, OnInit } from '@angular/core';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-properties',
  standalone: true,
  imports: [CommonModule, RouterModule],  // ✅ NavbarComponent REMOVED
  templateUrl: './properties.html',
  styleUrls: ['./properties.css'],
})
export class PropertiesComponent implements OnInit {
  showList = true;

  houses = [
    { id: 1, name: 'Unit 1', image: 'assets/unit1-bro.jpg' },
    { id: 2, name: 'Unit 2', image: 'assets/unit2-bro.jpg' },
    { id: 3, name: 'Unit 3', image: 'assets/unit3-bro.jpg' },
    { id: 4, name: 'Unit 4', image: 'assets/unit4-bro.jpg' },
    { id: 5, name: 'Unit 5', image: 'assets/unit5-bro.jpg' }
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.showList = event.url === '/properties' || event.url === '/properties/';
      });
  }

  goToUnit(id: number) {
    const unitMap: { [key: number]: string } = { 1: 'unit1', 2: 'unit2', 3: 'unit3', 4: 'unit4', 5: 'unit5' };
    const unitPath = unitMap[id];
    if (unitPath) {
      this.router.navigate(['/properties', unitPath]);
    }
  }
}