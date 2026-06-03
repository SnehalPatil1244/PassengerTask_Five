import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PassengerDashboardComponent } from './passenger-dashboard/passenger-dashboard.component';
import { PassengerCardComponent } from './passenger-card/passenger-card.component';
import { PassengerCountComponent } from './passenger-count/passenger-count.component';
import { MatCardModule } from "@angular/material/card";
import { MatDividerModule } from "@angular/material/divider";
import { MaterialModule } from '../material/material.module';



@NgModule({
  declarations: [
    PassengerDashboardComponent,
    PassengerCardComponent,
    PassengerCountComponent
  ],
  imports: [
    CommonModule,
    MatCardModule,
    MatDividerModule,
    MaterialModule
],
  exports : [PassengerDashboardComponent]
})
export class PassengerModule { }
