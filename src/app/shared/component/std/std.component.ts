import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Istd } from '../../model/std';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-std',
  templateUrl: './std.component.html',
  styleUrls: ['./std.component.scss']
})
export class StdComponent implements OnInit {

  constructor(
    private _snackBar : MatSnackBar,

    private _matDialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  stdArr: Array<Istd> = [
  {
    id: '101',
    fname: "Neha",
    lname: "Joshi",
    email: "neha.joshi@gmail.com",
    contact: "9876501234"
  },
  {
    id: '102',
    fname: "Rohit",
    lname: "Deshmukh",
    email: "rohit.deshmukh@gmail.com",
    contact: "9123409876"
  },
  {
    id: '103',
    fname: "Pooja",
    lname: "Nair",
    email: "pooja.nair@gmail.com",
    contact: "9988123456"
  },
  {
    id: '104',
    fname: "Suresh",
    lname: "Iyer",
    email: "suresh.iyer@gmail.com",
    contact: "9012678901"
  },
  {
    id: '105',
    fname: "Anjali",
    lname: "Bansal",
    email: "anjali.bansal@gmail.com",
    contact: "8899001122"
  }
];

isInEditMode : boolean = false

@ViewChild('fname') fname !: ElementRef
@ViewChild('lname') lname !: ElementRef
@ViewChild('email') email !: ElementRef
@ViewChild('contact') contact !: ElementRef

onAdd(){
  let stdObj:Istd = {
    fname: this.fname.nativeElement.value,
    lname: this.lname.nativeElement.value,
    email:this.email.nativeElement.value,
    contact: this.contact.nativeElement.value,
    id: Date.now().toString()
  }
  console.log(stdObj)
  this.stdArr.push(stdObj)

  this.fname.nativeElement.value = ''
  this.lname.nativeElement.value = ''
  this.email.nativeElement.value = ''
  this.contact.nativeElement.value = ''

  this._snackBar.open(`The Student Named ${stdObj.fname} ${stdObj.lname} Added Successfully`, 'Close', {
    horizontalPosition: 'right',
    verticalPosition: 'bottom',
    duration: 3000
  })
}

trackById(index: number, std: Istd){
  return std.id
}

onRemove(id: string){
  let matConfig = new MatDialogConfig()
  matConfig.disableClose = true

  let matDialogRef = this._matDialog.open(GetConfirmComponent, matConfig)
  matDialogRef.afterClosed()
  .subscribe({
    next : res => {
      console.log(res)

      if(res){
        let getIndex = this.stdArr.findIndex(s => s.id === id)
        let std = this.stdArr.splice(getIndex, 1)

        this._snackBar.open(`The Student Removed Successfully`, 'Close', {
          horizontalPosition: 'right',
          verticalPosition: 'bottom',
          duration: 3000
        })
      }
    }
  })
}

editId !: string
onEdit(std: Istd){
  this.fname.nativeElement.value = std.fname,
  this.lname.nativeElement.value = std.lname,
  this.email.nativeElement.value = std.email,
  this.contact.nativeElement.value = std.contact,
  this.editId = std.id

  this.isInEditMode = true
}

onUpdate(){
  let updatedObj: Istd = {
    fname: this.fname.nativeElement.value,
    lname: this.lname.nativeElement.value,
    email: this.email.nativeElement.value,
    contact: this.contact.nativeElement.value,
    id: this.editId
  }
  console.log(updatedObj)
  
  let getIndex = this.stdArr.findIndex(f => f.id === updatedObj.id)
  this.stdArr[getIndex] = updatedObj

  this.fname.nativeElement.value=''
  this.lname.nativeElement.value=''
  this.email.nativeElement.value =''
  this.contact.nativeElement.value =''

  this.isInEditMode = false

  this._snackBar.open(`The Student Named ${updatedObj.fname} ${updatedObj.lname} Updated Successfully`, 'Close', {
    horizontalPosition: 'right',
    verticalPosition: 'bottom',
    duration: 3000
  })
}

}
