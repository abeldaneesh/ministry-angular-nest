import { Component, Input } from '@angular/core';

export interface Minister {
  name: string;
  portfolio: string;
  imageUrl: string;
}

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  @Input({ required: true }) minister!: Minister;

  handleImageError(event: Event) {
    const imgElement = event.target as HTMLImageElement;
    imgElement.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(this.minister.name)}&size=240&background=e2e8f0&color=475569`;
  }
}
