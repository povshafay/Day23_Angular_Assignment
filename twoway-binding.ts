import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-twoway-binding',
  standalone: true,
  imports: [FormsModule],  // Import FormsModule here for ngModel
  templateUrl: './twoway-binding.html',
  styleUrl: './twoway-binding.css'
})
export class TwowayBindingComponent {
  studentName: string = '';
}
