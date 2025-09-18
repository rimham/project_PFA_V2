import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hero } from "./hero/hero.component";
import { About } from "./about/about";
import { Stats } from "./stats/stats.component";
import { Services } from "./services/services..component";
import { Footer } from "./footer/footer.component";
import { FaqComponent } from "./faq/faq.component";
import { ContactFormComponent } from "./contact-form/contact-form.component";
import { BlogComponent } from "./blog/blog.component";
import { BannerComponent } from "./banner/banner.component";
import { TestimonialComponent } from "./testimonial/testimonial.component";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Hero, About, Stats, Services, Footer, FaqComponent, ContactFormComponent, BlogComponent, BannerComponent, TestimonialComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('insurance-website');
}
