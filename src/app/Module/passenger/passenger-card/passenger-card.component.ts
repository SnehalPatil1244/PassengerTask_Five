import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { IPassenger } from 'src/app/model/passenger';
import { PassengerService } from 'src/app/Services/passenger.service';
import { SnackbarService } from 'src/app/Services/snackbar.service';

@Component({
  selector: 'app-passenger-card',
  templateUrl: './passenger-card.component.html',
  styleUrls: ['./passenger-card.component.scss']
})
export class PassengerCardComponent implements OnInit {
@Input() passobj !: IPassenger
@Output() emitcheckingflag : EventEmitter<boolean> = new EventEmitter<boolean>()
isInEditMode : boolean = false
@ViewChild('fullname') fullname !: ElementRef
  constructor(private passservice : PassengerService,
              private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
  }

  onUpdate(){
    this.passobj.fullname = this.fullname.nativeElement.value
    this.passservice.updatepassenger(this.passobj)
    .subscribe({
      next : data =>{
        console.log(data);
        this.snackbar.opensnackbar(data.msg)
        this.isInEditMode = false
        
      },
      error : err =>{
        console.log(err);
        this.snackbar.opensnackbar(err.msg)
        
      }
    })

  }

  onRemove(){
    this.passservice.removepassenger(this.passobj.id)
    .subscribe({
      next : data =>{
        this.snackbar.opensnackbar(data.msg)
        if(this.passobj.ckeckedIn){
          this.emitcheckingflag.emit(true)

        }
      },
      error : err =>{
        this.snackbar.opensnackbar(err.msg)
      }
    })
  }

}
