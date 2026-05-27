import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../model/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmationComponent } from '../getconfirmation/getconfirmation.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

@Input() gettodo!:Array<Itodo>

@Output() emitremove : EventEmitter<string> = new EventEmitter<string>()
@Output() emitedit : EventEmitter<Itodo> = new EventEmitter<Itodo>()


  constructor(private _matdilog :MatDialog) { }

  ngOnInit(): void {
  }

  trackby(index:number , todo:Itodo){
    return todo.todoId
  }

  onremove(todoid:string){
let configo = new MatDialogConfig()
configo.width='400px',
configo.data='Are you Sure Remove Data',
configo.disableClose=true

let matconf = this._matdilog.open(GetconfirmationComponent,configo)

matconf.afterClosed().subscribe(isconform=>{
  if(isconform){
this.emitremove.emit(todoid)

  }
})

  }

  onedit(todo:Itodo){
this.emitedit.emit(todo)
  }

}
