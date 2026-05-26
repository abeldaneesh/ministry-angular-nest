import { Component, signal, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnDestroy {
  images = [
    'https://images.indianexpress.com/2024/04/kerala-government-case.jpg?w=1200',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Kerala_Legislative_Assembly%2C_Thiruvananthapuram.jpg/500px-Kerala_Legislative_Assembly%2C_Thiruvananthapuram.jpg',
    'https://c.ndtvimg.com/2025-09/4h0ejrgo_kerala_625x300_19_September_25.jpeg?downsize=400:225'
  ];
  
  currentImageIndex = signal(0);
  private intervalId: any;

  accordionItems = [
    {
      title: 'Sustainable Infrastructure',
      content: 'Developing eco-friendly infrastructure projects that minimize environmental impact while maximizing connectivity and economic growth across all districts.'
    },
    {
      title: 'Technology & Innovation',
      content: 'Transforming Kerala into a global hub for IT, startups, and innovation, fostering a knowledge-based economy with focus on AI, space tech, and green technologies.'
    },
    {
      title: 'Inclusive Education',
      content: 'Elevating our world-class education system further by integrating modern skill development programs and ensuring equal access to quality education for all sections of society.'
    },
    {
      title: 'Healthcare Excellence',
      content: 'Strengthening the public healthcare system with advanced facilities, telemedicine, and comprehensive health coverage to maintain highest healthcare standards.'
    }
  ];

  openAccordionIndex = signal<number | null>(null);

  toggleAccordion(index: number) {
    this.openAccordionIndex.update(current => current === index ? null : index);
  }

  constructor() {
    this.startCarousel();
  }

  nextImage() {
    this.currentImageIndex.update(i => (i + 1) % this.images.length);
  }

  prevImage() {
    this.currentImageIndex.update(i => (i - 1 + this.images.length) % this.images.length);
  }

  startCarousel() {
    this.intervalId = setInterval(() => {
      this.nextImage();
    }, 5000);
  }
  
  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}
