import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomButton } from '../custom-button/custom-button';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-homepage',
  imports: [CommonModule, CustomButton],
  templateUrl: './homepage.html',
  styleUrl: './homepage.scss'
})
export class Homepage {
   buttons = [
    { id: 'btn1', text: 'Button 1' },
    { id: 'btn2', text: 'Button 2' }
  ];

  constructor(private toastr: ToastrService) {}

  handleButtonClick(buttonId: string) {
    if (buttonId === 'btn1') {
      this.toastr.info("",'Button 1 is clicked',{ timeOut: 3000, positionClass: 'toast-top-right', } );
    } else if (buttonId === 'btn2') {
      this.toastr.info("",'Button 2 is clicked',{ timeOut: 3000, positionClass: 'toast-top-right', } );
    }
  }

  
}
