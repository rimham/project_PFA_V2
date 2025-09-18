import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-faq',
  imports: [CommonModule],
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css']
})
export class FaqComponent {

  faqs = [
    { 
      question: "Pourquoi notre consultation est-elle gratuite?", 
      answer: "Parce que nous souhaitons vous offrir un premier avis sans engagement.",
      open: false 
    },
    { 
      question: "Le changement d’assurance est-il le seul moyen d’économiser?", 
      answer: "Non, il existe aussi des options de couverture et des ajustements de franchise.",
      open: false 
    },
    { 
      question: "Combien puis-je économiser?", 
      answer: "Cela dépend de votre situation personnelle, en moyenne nos clients économisent 20%.",
      open: false 
    },
    { 
      question: "Dois-je venir à votre bureau?", 
      answer: "Non, nous proposons aussi des consultations en ligne ou par téléphone.",
      open: false 
    },
    { 
      question: "Quelles sont les échéances importantes en matière d’assurance?", 
      answer: "Généralement le 30 novembre, mais cela dépend du type de contrat.",
      open: false 
    },
    { 
      question: "Dans quelles langues offrez-vous des conseils?", 
      answer: "Nous proposons des conseils en français, anglais et allemand.",
      open: false 
    },
    { 
      question: "La première consultation est-elle la seule gratuite?", 
      answer: "Oui, mais elle est suffisante pour bien vous orienter.",
      open: false 
    }
  ];

  toggleFaq(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }

}
