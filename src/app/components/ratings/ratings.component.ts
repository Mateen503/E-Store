import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ratings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ratings.component.html',
  styleUrl: './ratings.component.css'
})
export class RatingsComponent {
  score = input<number>(0);

  getStars(): string[] {
    const value = Math.min(this.score(), 5);
    const stars = [];
    
    for (let i = 1; i <= 5; i++) {
      if (i <= value) {
        stars.push('★');
      } else {
        stars.push('☆');
      }
    }
    
    return stars;
  }
}
