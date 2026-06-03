import { Injectable } from '@angular/core';
import { IpassChild, IPassenger, Ires } from '../model/passenger';
import { Observable, observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {
   passengerArr : Array<IPassenger>= [
  {
    id:"1",
    fullname:'Stephen',
    ckeckedIn:true,
     checkInDate:11234567899,
     children:null
  },
  {
    id:"2",
    fullname:'Rose',
    ckeckedIn:false,
     checkInDate:null,
     children:[
      {name:'Ted',age:12},
      {name:'Chioe',age:7}
     ]
  },
  {
    id:"3",
    fullname:'john',
    ckeckedIn:false,
     checkInDate:18765421,
     children:null
  },
  {
    id:"2",
    fullname:'may',
    ckeckedIn:true,
     checkInDate:null,
     children:[
      {name:'hdd',age:14},
      {name:'fsd',age:6}
     ]
  }
  ]


  constructor() { }

 

  
fetchpassenger() : Observable<IPassenger[]>{
  return of(this.passengerArr)

}

updatepassenger(updatedobj : IPassenger) : Observable<Ires<IPassenger>>{
  let getindex = this.passengerArr.findIndex(s => s.id === updatedobj.id)
  this.passengerArr[getindex] = updatedobj
  return of({
    msg : `The Passenger With Id ${updatedobj.id} Is Updated Successfully !!`,
    data : updatedobj
  })

}

removepassenger(id : string) : Observable<Ires<IPassenger>>{
  let getindex = this.passengerArr.findIndex(s => s.id === id)
  let removepass = this.passengerArr.splice(getindex,1)
  return of({
    msg : `The Passenger With Is ${removepass[0].id} Is Removed Successfully !!`,
    data : removepass[0]

  })


}

  
}
