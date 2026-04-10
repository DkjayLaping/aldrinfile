import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,                    // ✅ Fixed: standalone: true
  imports: [CommonModule],             // ✅ Fixed: Added CommonModule
  templateUrl: './about.html',
  styleUrls: ['./about.css'],           // ✅ Fixed: styleUrls (plural)
})
export class AboutComponent {}