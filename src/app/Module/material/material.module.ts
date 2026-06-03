import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';
import {MatDividerModule} from '@angular/material/divider';





const MatArr = [MatButtonModule, MatCardModule,MatIconModule,MatSnackBarModule,MatDialogModule,MatDividerModule]
@NgModule({
  declarations: [],
  imports: [CommonModule, ...MatArr],
  exports : [...MatArr]
})
export class MaterialModule { }
