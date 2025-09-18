import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-blog',
  imports: [CommonModule],

  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css']
})
export class BlogComponent {
  blogPosts = [
    {
      title: '5 Common Insurance Mistakes and How to Avoid Them',
      description: 'Practical tips to help you protect your coverage, save money, and avoid costly errors.',
      author: 'Jane Cooper',
      date: '11 Jan 2022',
      readTime: '5 min read',
      image: 'https://academy-of-capital.ru/upload/medialibrary/b17/lg2rktqo3ey2fx0u8gcp5l15crqic8u6.jpg'
    },
    {
      title: 'Life Changes That Should Prompt a Policy Review',
      description: 'Key moments in life when updating your insurance can save you from future headaches.',
      author: 'Ralph Edwards',
      date: '11 Jan 2022',
      readTime: '5 min read',
      image: 'https://img.freepik.com/premium-photo/smartly-dressed-colleagues-business-meeting_13339-206845.jpg'
    }
  ];
}