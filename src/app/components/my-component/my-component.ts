import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-my-component',
  styleUrl: './my-component.css',
  templateUrl: './my-component.html',
})
export class MyComponent {
  name = 'Kittu';
  username = 'Kittu';
  btnClass = 'bg-red-600 rounded-md text-white p-3 cursor-pointer';
  imageSrc =
    'https://imgs.search.brave.com/dOyYvhMtBhCxaMMjAUd3UTTBzD_c1VzjuKSJJ_MXzP0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/ZGlzcGxhdGUuY29t/L2FydHdvcmsvMjAy/NS0wMi0yNS9lYjEw/ZGUzMzgxNDFhMWQ2/MzIzYWM4MWFiMDdl/NGU1NF9kNjU0ZGM0/ZGYxMmEwODczYmM5/OGE5ZWQ4Yjk0ZjEy/MS5qcGc_c3BlZWRz/aXplPXdfNjgx';
  clickListener() {
    alert('Clicked the button');
  }
}
