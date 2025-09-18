import { Component } from '@angular/core';

@Component({
  selector: 'app-testimonial',
  templateUrl: './testimonial.component.html',
  styleUrls: ['./testimonial.component.css']
})
export class TestimonialComponent {
  testimonials = [
    {
      text: 'They made insurance simple and stress-free. Everything was explained clearly, and I finally feel confident knowing I have the right coverage for my needs.',
      author: 'Sophie M.',
      location: 'Zurich',
      image: 'https://lens.usercontent.google.com/image?vsrid=CO2agYvIgfWScxACGAEiJDc5MTE1YjEzLWM5YzItNDUwOS04ZDE3LWExNDhkNzc0MzNlNDIGIgJsdSgEOKvZ_duq3o8D&gsessionid=QYIYuXAfLLpMG43X9HsXAI1jJaEOUe_fdxOp8avWh2JnrLOUSpfPRghttps://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTqN0Y9C1KZL_s4xm-l4uAJUEjF9jq5Wt8YzRGLs8dBSuTG5wXihttps://m.media-amazon.com/images/I/51cOBkdf3vL._SY350_.jpghttps://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQMFJlRImwMz7T67K2fUrwafF7gJ_VX8xFzlibg0ba1Q68uikex'
    }
    // Add more testimonials as needed
  ];
  currentIndex = 0;

  prevTestimonial() {
    this.currentIndex = (this.currentIndex > 0) ? this.currentIndex - 1 : this.testimonials.length - 1;
  }

  nextTestimonial() {
    this.currentIndex = (this.currentIndex < this.testimonials.length - 1) ? this.currentIndex + 1 : 0;
  }
}