import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { TwowayBindingComponent } from './components/twoway-binding/twoway-binding';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [
    RouterOutlet,
    TwowayBindingComponent  // Import your two-way binding component here
  ]
})
export class App {}
