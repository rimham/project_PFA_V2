import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  imports: [CommonModule],

  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class Services {
  services = [
    { icon: '🏥', title: 'Health Insurance', description: 'Find the best health coverage tailored to your needs — at the most competitive price.' },
    { icon: '❤️', title: 'Life Insurance', description: 'Protect your loved ones’ future with flexible life insurance solutions you can trust.' },
    { icon: '⚖️', title: 'Legal Protection', description: 'Legal coverage when you need it most — without the stress or high costs.' },
    { icon: '🚗', title: 'Car Insurance', description: 'Affordable, reliable auto insurance — compare top offers and drive with confidence.' },
    { icon: '💰', title: 'Tax Advice', description: 'Expert guidance to optimize your tax return and avoid costly mistakes.' },
    { icon: '🏠', title: 'House Insurance', description: 'Comprehensive protection for your home and belongings — peace of mind, guaranteed.' }
  ];
}



