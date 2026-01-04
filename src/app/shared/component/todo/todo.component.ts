import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Itodo } from '../../model/todo';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent implements OnInit {

  constructor(
    private _snackBar : MatSnackBar,

    private _matDialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  todoArr = [
    {
      todoItem: 'HTML',
      todoId: '123',
    },
    {
      todoItem: 'Javascript',
      todoId: '124',
    },
    {
      todoItem: 'CSS',
      todoId: '125',
    },
    {
      todoItem: 'Angular',
      todoId: '126',
    },
  ];

  @ViewChild('todoItem') todoItem !: ElementRef

  isInEditMode: boolean = false

  onAdd(){
    let todoObj: Itodo= {
      todoItem: this.todoItem.nativeElement.value,
      todoId: Date.now().toString()
    }
    console.log(todoObj)
    this.todoArr.push(todoObj)
    this.todoItem.nativeElement.value = ''

    this._snackBar.open(`The TodoItem Added Successfully`, 'Close', {
      horizontalPosition: 'right',
      verticalPosition: 'bottom',
      duration: 3000
    })
  }

  trackById(index: number, todo: Itodo){
    return todo.todoId 
  }

  onRemove(id: string){
    let matDialogConfig = new MatDialogConfig()
    matDialogConfig.disableClose = true

    let matDialogRef = this._matDialog.open(GetConfirmComponent, matDialogConfig)
    matDialogRef.afterClosed()
    .subscribe({
      next : res => {
        console.log(res)

        if(res){
          let getIndex = this.todoArr.findIndex(t => t.todoId === id)
          this.todoArr.splice(getIndex, 1)

          this._snackBar.open(`The TodoItem Removed Successfully`, 'Close', {
            horizontalPosition: 'right',
            verticalPosition: 'bottom',
            duration: 3000
          })
        }
      }
    })
  }

  editId !: string

  onEdit(todo: Itodo){
    this.todoItem.nativeElement.value = todo.todoItem,
    this.editId = todo.todoId

    this.isInEditMode = true
  }

  onUpdate(){
    let updatedObj: Itodo = {
      todoItem: this.todoItem.nativeElement.value,
      todoId: this.editId
    }
    console.log(updatedObj)
    
    let getIndex = this.todoArr.findIndex(f => f.todoId === updatedObj.todoId)
    this.todoArr[getIndex] = updatedObj

    this.todoItem.nativeElement.value = ''
    this.isInEditMode = false
    
    this._snackBar.open(`The TodoItem Updated Successfully`, 'Close', {
      horizontalPosition: 'right',
      verticalPosition: 'bottom',
      duration: 3000
    })
  }

}
