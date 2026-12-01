import { Component, inject } from '@angular/core';
import { SavedService } from '../../services/saved';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  readonly saved = inject(SavedService);
}