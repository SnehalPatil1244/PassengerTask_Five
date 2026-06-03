import { Component, OnInit } from '@angular/core';
import { IPassenger } from 'src/app/model/passenger';
import { PassengerService } from 'src/app/Services/passenger.service';

@Component({
  selector: 'app-passenger-dashboard',
  templateUrl: './passenger-dashboard.component.html',
  styleUrls: ['./passenger-dashboard.component.scss']
})
export class PassengerDashboardComponent implements OnInit {
PassArr !: IPassenger[]
checkInArr !: IPassenger[]
  constructor( private _passervice : PassengerService) { }

  ngOnInit(): void {
   this.getpassenger()
   this.getcheckincount()
   
  }

  getpassenger(){
     this._passervice.fetchpassenger()
    .subscribe({
      next : data => {
        this.PassArr = data
      },
      error : err =>{
        console.log(err);
        
      }
    })
  }

  getcheckincount(){
    this.checkInArr = this.PassArr.filter(p =>{
      return p.ckeckedIn
    })
  }

  onRemoveFlag(flag : boolean){
    this.getcheckincount()

  }

}
